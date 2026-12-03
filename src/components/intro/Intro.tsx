'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { Hanging, type HangingHandle } from '@/components/Hanging'
import { heroFrame, introFrame, invalidateStage, stage } from '@/components/stage/state'
import { type Cue, playCue } from '@/components/sound/cues'
import { founders } from '@/data/founders'
import { site } from '@/data/site'
import { founderColor } from '@/lib/founderColor'
import { swings } from '@/lib/pendulum'
import { INTRO_SEEN, REPLAY_INTRO } from './shared'

gsap.registerPlugin(useGSAP)

/**
 * The opening sequence. It is a layer over the finished hero, and its last frame
 * is the hero, so ending or skipping it never swaps one picture for another.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null)
  const skipButton = useRef<HTMLButtonElement>(null)
  const badges = useRef<(HangingHandle | null)[]>([])
  const skipIntro = useRef(() => {})

  useGSAP((_context, contextSafe) => {
    const html = document.documentElement
    const q = gsap.utils.selector(root)
    const page = '[data-hero-reveal], [data-site-header]'
    let timeline: gsap.core.Timeline | null = null
    let skipping = false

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
      const current = timeline
      current.pause()
      // Runs the rest of the film quickly instead of cutting.
      gsap.to(current, { time: current.duration(), duration: 0.9, ease: 'power2.inOut', overwrite: true })
    }

    skipIntro.current = skip

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') skip()
    }
    const onFocus = (event: FocusEvent) => {
      const target = event.target as Element
      if (target !== skipButton.current && !target.closest('[data-sound-toggle]')) skip()
    }
    const addListeners = () => {
      window.addEventListener('keydown', onKey)
      window.addEventListener('wheel', skip, { passive: true })
      window.addEventListener('touchmove', skip, { passive: true })
      document.addEventListener('focusin', onFocus)
    }
    const removeListeners = () => {
      window.removeEventListener('keydown', onKey)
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
      // A tall screen needs the camera further back to hold all three figures.
      const portrait = window.innerWidth / window.innerHeight < 0.9
      const letters = q('[data-letter]')
      const captions = q('[data-caption]')
      const drops = q('[data-drop]')
      const lines = q('[data-badge]')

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
        .set(lines, { opacity: 1 })
        // The line ends are above the frame; the badges hang out of sight below them.
        .set(drops, { yPercent: -100, y: -40 })

        // 0.0 The wordmark, in the dark
        .fromTo(letters, { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.07 }, 0.15)
        .to(q('[data-veil]'), { opacity: 0, duration: 2.2, ease: 'power1.inOut' }, 0.7)
        .to(stage, { key: 0.55, duration: 2, ease: 'power1.inOut' }, 0.7)

        // 1.6 Three lines fall and pull taut
        .to(q('[data-wordmark]'), { opacity: 0, scale: 1.06, duration: 0.8, ease: 'power2.in' }, 1.5)
        .fromTo(q('[data-plumb]'), { scaleY: 0 }, { scaleY: 1, duration: 0.9, stagger: 0.16, ease: 'expo.in' }, 1.1)

      captions.forEach((caption, i) => {
        const [start, end] = [
          [2.1, 3.1],
          [3.4, 5.1],
          [6.0, 7.3],
        ][i]
        tl.fromTo(caption, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7 }, start)
        tl.to(caption, { opacity: 0, y: -16, duration: 0.45, ease: 'power2.in' }, end)
      })

      tl
        // 2.4 The camera passes each figure as its own light comes up
        .to(stage, { pan: 1.05, duration: 3.1, ease: 'sine.inOut' }, 2)
        .to(stage, { light1: 1, duration: 0.9, ease: 'sine.inOut' }, 2)
        .to(stage, { light2: 1, duration: 0.9, ease: 'sine.inOut' }, 3.1)
        .to(stage, { light3: 1, duration: 0.9, ease: 'sine.inOut' }, 4.1)
        .to(q('[data-plumb]'), { opacity: 0.35, duration: 0.8 }, 2.6)
        .to('[data-stage-still]', { opacity: 1, duration: 1.6, ease: 'sine.inOut' }, 4.6)

        // 4.9 The badges come down the lines
        .to(stage, { settle: portrait ? 0.92 : 0.6, pan: 0, key: 0.8, duration: 1.4, ease: 'power2.inOut' }, 5.1)
        .to(q('[data-plumb]'), { opacity: 0, duration: 0.4 }, 5)
        .to(drops, { yPercent: 0, y: 0, duration: 1, stagger: 0.16, ease: 'back.out(1.2)' }, 4.9)

      lines.forEach((_, i) => {
        tl.call(sound('line', i), undefined, 1.95 + i * 0.16)
        tl.call(sound('figure', i), undefined, [2.1, 3.2, 4.2][i % 3])
        tl.call(sound('impact', i), undefined, 5.4 + i * 0.16)
        tl.call(() => badges.current[i]?.kick([30, -26, 28][i % 3] * (portrait ? 0.5 : 1)), undefined, 5.35 + i * 0.16)
      })

      tl.call(sound('resolve'), undefined, 7.9)

      tl
        // 7.2 They lift away while the camera pulls back to the hero
        .to(drops, { yPercent: -100, y: -40, duration: 0.9, stagger: 0.08, ease: 'power3.in' }, 7.1)
        .to(stage, { settle: 1, key: 1, duration: 2, ease: 'power2.inOut' }, 7)
        .fromTo(
          '[data-hero-reveal]',
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, immediateRender: false },
          7.9,
        )
        .to(q('[data-caption-shade]'), { opacity: 0, duration: 1.2, ease: 'sine.inOut' }, 7.4)
        .to('[data-hero-scrim]', { opacity: 1, duration: 1.4, ease: 'sine.inOut' }, 7.2)
        .to('[data-site-header]', { opacity: 1, duration: 0.8 }, 8.1)
        .to('[data-scroll-cue]', { scaleY: 1, duration: 0.7, ease: 'back.out(2)' }, 8.6)
        .to(skipButton.current, { autoAlpha: 0, duration: 0.4 }, 8)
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
        {/* Keeps the captions readable over bright figures */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-deep-black via-deep-black/75 to-transparent" data-caption-shade />
        <div data-veil className="absolute inset-0 bg-deep-black" />

        <p data-wordmark className="absolute inset-0 flex items-center justify-center font-display text-(length:--text-hero) leading-none font-light tracking-[0.14em] opacity-0">
          <span className="flex overflow-hidden pl-[0.14em]">
            {[...site.name].map((letter, i) => (
              <span key={i} data-letter className="inline-block">
                {letter}
              </span>
            ))}
          </span>
        </p>

        <div className="absolute inset-x-0 top-0 grid grid-cols-3 justify-items-center px-[3vw] lg:px-[10vw]">
          {founders.map((founder, i) => (
            <div key={founder.id} data-badge style={founderColor(founder.color)} className="relative w-full max-w-52 opacity-0">
              <span data-plumb className="absolute top-0 left-1/2 -ml-px h-svh w-0.5 origin-top bg-(--founder)" />
              <div data-drop className="px-1">
                <Hanging
                  ref={(handle) => {
                    badges.current[i] = handle
                  }}
                  config={swings[i % swings.length]}
                  lineLength={['50svh', '55svh', '47svh'][i % 3]}
                >
                  <div className="rounded-xl border border-line-strong bg-obsidian px-3 pt-7 pb-4 lg:px-5 lg:pb-5">
                    <p className="font-mono text-xs text-stone-gray">{founder.cardNumber}</p>
                    <p className="mt-5 font-display text-sm leading-tight lg:mt-10 lg:text-xl">{founder.name}</p>
                    <p className="mt-1.5 min-h-8 text-xs text-(--founder) lg:min-h-0 lg:text-sm">{founder.discipline}</p>
                  </div>
                </Hanging>
              </div>
            </div>
          ))}
        </div>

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
