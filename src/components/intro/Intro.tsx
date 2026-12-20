'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { heroFrame, introFrame, invalidateStage, stage } from '@/components/stage/state'
import { type Cue, playCue, sound as audio } from '@/components/sound/cues'
import { site } from '@/data/site'
import { INTRO_SEEN, REPLAY_INTRO } from './shared'

gsap.registerPlugin(useGSAP)

/**
 * The opening sequence. It is a layer over the finished hero, and its last frame
 * is the hero, so ending or skipping it never swaps one picture for another.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null)
  const skipButton = useRef<HTMLButtonElement>(null)
  const skipIntro = useRef(() => {})

  useGSAP((_context, contextSafe) => {
    const html = document.documentElement
    const q = gsap.utils.selector(root)
    const page = '[data-hero-reveal], [data-hero-name], [data-site-header]'
    let timeline: gsap.core.Timeline | null = null
    let skipping = false
    let held: ReturnType<typeof setTimeout> | null = null

    /** Ends the wait on the greeting. */
    const enter = () => {
      if (!held) return
      clearTimeout(held)
      held = null
      gsap.to(root.current!.querySelector('[data-enter]'), { opacity: 0, duration: 0.3 })
      if (!skipping) timeline?.play()
    }

    const finish = () => {
      timeline = null
      skipping = false
      delete html.dataset.intro
      delete html.dataset.introReady
      gsap.set([page, '[data-scroll-cue]', '[data-stage-still]', '[data-hero-scrim]'], { clearProps: 'all' })
      Object.assign(stage, { ...heroFrame, pointerX: stage.pointerX, pointerY: stage.pointerY, scroll: stage.scroll })
      invalidateStage()
      removeListeners()
    }

    const skip = () => {
      if (!timeline || skipping) return
      skipping = true
      enter()
      const current = timeline
      current.pause()
      // Runs the rest of the film quickly instead of cutting.
      gsap.to(current, { time: current.duration(), duration: 0.9, ease: 'power2.inOut', overwrite: true })
    }

    skipIntro.current = skip

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') skip()
      else enter()
    }
    const onFocus = (event: FocusEvent) => {
      const target = event.target as Element
      if (target !== skipButton.current && !target.closest('[data-sound-toggle]')) skip()
    }
    const addListeners = () => {
      window.addEventListener('keydown', onKey)
      window.addEventListener('pointerup', enter)
      window.addEventListener('wheel', skip, { passive: true })
      window.addEventListener('touchmove', skip, { passive: true })
      document.addEventListener('focusin', onFocus)
    }
    const removeListeners = () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerup', enter)
      if (held) clearTimeout(held)
      held = null
      window.removeEventListener('wheel', skip)
      window.removeEventListener('touchmove', skip)
      document.removeEventListener('focusin', onFocus)
    }

    const play = contextSafe!(() => {
      timeline?.kill()
      html.dataset.intro = 'play'
      html.dataset.introReady = ''
      sessionStorage.setItem(INTRO_SEEN, '1')
      addListeners()

      Object.assign(stage, introFrame)
      const letters = q('[data-letter]')
      const captions = q('[data-caption]')

      const sound = (cue: Cue, index?: number) => () => {
        if (!skipping) playCue(cue, index)
      }
      const tl = gsap.timeline({ onUpdate: invalidateStage, onComplete: finish, defaults: { ease: 'power3.out' } })
      timeline = tl

      tl.set(root.current, { autoAlpha: 1 })
        .set(q('[data-veil], [data-caption-shade]'), { opacity: 1 })
        .set(page, { opacity: 0 })
        .set('[data-scroll-cue]', { scaleY: 0 })
        .set('[data-stage-still], [data-hero-scrim]', { opacity: 0 })
        .set(q('[data-wordmark]'), { opacity: 1, scale: 1 })
        .set(captions, { opacity: 0 })

        // 0.0 A greeting, in the dark
        .fromTo(letters, { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.07 }, 0.15)
        // Rests here while the browser is holding the music back, but never for long
        .call(
          () => {
            if (skipping || !audio.waiting) return
            tl.pause()
            held = setTimeout(enter, 5000)
            gsap.to(q('[data-enter]'), { opacity: 1, duration: 0.5 })
          },
          undefined,
          1.2,
        )
        .to(q('[data-wordmark]'), { opacity: 0, scale: 1.06, duration: 0.6, ease: 'power2.in' }, 1.25)
        .to(q('[data-veil]'), { opacity: 0, duration: 1.4, ease: 'power1.inOut' }, 1.2)
        .to('[data-stage-still]', { opacity: 1, duration: 1.6, ease: 'sine.inOut' }, 4.4)

        // 1.5 The camera moves around one figure, which is lit from one side, then the other, then whole
        .to(stage, { pan: 1, duration: 4, ease: 'sine.inOut' }, 1.4)
        .to(stage, { light1: 1.9, duration: 0.8, ease: 'sine.out' }, 1.5)
        .to(stage, { light1: 0, duration: 0.7, ease: 'sine.inOut' }, 2.9)
        .to(stage, { light2: 2.4, duration: 0.8, ease: 'sine.inOut' }, 2.9)
        .to(stage, { light1: 1, light2: 1, light3: 1, key: 1, duration: 1, ease: 'sine.inOut' }, 4.4)

      captions.forEach((caption, i) => {
        const [start, end] = [
          [1.6, 2.7],
          [3.05, 4.15],
          [4.5, 5.6],
        ][i]
        tl.fromTo(caption, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.55 }, start)
        tl.to(caption, { opacity: 0, y: -16, duration: 0.35, ease: 'power2.in' }, end)
        tl.call(sound('figure', i), undefined, start - 0.1)
      })

      tl.call(sound('resolve'), undefined, 5.7)

      tl
        // 5.2 The camera pulls back to the hero, and the name answers the greeting
        .to(stage, { settle: 1, pan: 0, duration: 1.9, ease: 'power2.inOut' }, 5.2)
        .to(q('[data-caption-shade]'), { opacity: 0, duration: 1, ease: 'sine.inOut' }, 5.5)
        .to('[data-hero-scrim]', { opacity: 1, duration: 1.2, ease: 'sine.inOut' }, 5.5)
        .set('[data-hero-name]', { opacity: 1, yPercent: 110 }, 5.8)
        .to('[data-hero-name]', { yPercent: 0, duration: 1.1, stagger: 0.12 }, 5.9)
        .fromTo(
          '[data-hero-reveal]',
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, immediateRender: false },
          6.5,
        )
        .to('[data-site-header]', { opacity: 1, duration: 0.7 }, 6.7)
        .to('[data-scroll-cue]', { scaleY: 1, duration: 0.6, ease: 'back.out(2)' }, 6.9)
        .to(skipButton.current, { autoAlpha: 0, duration: 0.4 }, 6.3)
        .set(skipButton.current, { clearProps: 'all' })
    })

    const replay = () => {
      window.scrollTo({ top: 0, behavior: 'instant' })
      play()
    }
    window.addEventListener(REPLAY_INTRO, replay)

    if (html.dataset.intro === 'play') {
      // On a very slow connection the page has already revealed itself. Leave it alone.
      if (performance.now() > 5500) delete html.dataset.intro
      else play()
    }

    return () => {
      window.removeEventListener(REPLAY_INTRO, replay)
      removeListeners()
      delete html.dataset.introReady
      Object.assign(stage, heroFrame)
    }
  })

  return (
    <div ref={root} data-intro-overlay className="fixed inset-0 z-50 overflow-hidden">
      <div aria-hidden className="pointer-events-none">
        {/* Keeps the captions readable over a bright figure */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-deep-black via-deep-black/75 to-transparent" data-caption-shade />
        <div data-veil className="absolute inset-0 bg-deep-black" />

        <p data-wordmark className="absolute inset-0 flex items-center justify-center font-display text-(length:--text-hero) leading-none font-light tracking-[0.14em] opacity-0">
          <span className="flex overflow-hidden pl-[0.14em]">
            {[...site.intro.wordmark].map((letter, i) => (
              <span key={i} data-letter className="inline-block">
                {letter}
              </span>
            ))}
          </span>
        </p>

        <p data-enter className="absolute inset-x-0 top-[62svh] text-center text-stone-gray opacity-0">
          {site.intro.enter}
        </p>

        {site.intro.lines.map((line) => (
          <p
            key={line}
            data-caption
            className="absolute inset-x-0 bottom-[13svh] px-6 text-center font-display text-2xl font-light tracking-[0.12em] uppercase opacity-0 lg:bottom-[8svh] lg:text-5xl"
          >
            {line}
          </p>
        ))}
      </div>

      <button
        ref={skipButton}
        type="button"
        onClick={() => skipIntro.current()}
        className="absolute bottom-5 left-[6vw] min-h-11 font-display text-xs font-medium tracking-[0.15em] uppercase underline decoration-line-strong underline-offset-8 hover:text-ice-blue"
      >
        Skip intro
      </button>
    </div>
  )
}
