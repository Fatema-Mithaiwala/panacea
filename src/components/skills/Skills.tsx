'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { type AccentColor, layers } from '@/data/layers'
import { getProject } from '@/data/projects'
import { site } from '@/data/site'
import { canRunScene } from '@/lib/canRunScene'
import { accentColor } from '@/lib/accentColor'
import { beats, invalidateMorph, morph, stops } from './morph'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const Sculpture = dynamic(() => import('./Sculpture'), { ssr: false })

// Where each skill sits beside the figure, in parts of the figure's box, and how close its line comes to the middle.
const rows = [
  { row: '27%', edge: '11.5cqh' },
  { row: '43%', edge: '9.5cqh' },
  { row: '59%', edge: '7.2cqh' },
]

const steps: { short: string; color: AccentColor }[] = [
  ...layers.map(({ short, color }) => ({ short, color })),
  { short: site.skills.finale.short, color: 'bone' },
]

const titleClass =
  'font-display text-[clamp(1.75rem,4.6vw,4.75rem)] leading-[1.1] font-light tracking-[0.02em] text-balance'
const panelClass =
  'relative grid items-center gap-8 py-12 sm:grid-cols-2 staged:absolute staged:inset-0 staged:block staged:py-0'
const captionClass =
  'staged:absolute staged:inset-x-0 staged:max-lg:top-[calc(100svh-12.5rem)] staged:px-[6vw] staged:text-center staged:lg:bottom-[7svh]'

/** Lets the figure sink into the dark above the text on narrow screens. */
const fade = 'max-lg:mask-[linear-gradient(#000_72%,transparent)]'
/** Where the figure stands: the whole screen, or on narrow ones between the steps and the text, never behind it. */
const figureClass = 'absolute inset-0 max-lg:top-28 max-lg:bottom-[12.5rem]'

/**
 * One figure that is rebuilt for each layer of the stack as the visitor scrolls. With
 * reduced motion or a very short screen it is a plain list with still images.
 */
export function Skills() {
  const runway = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [live, setLive] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // The 3D is only fetched when the section is getting close.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setLive(canRunScene())
      },
      { rootMargin: '120% 0px' },
    )
    observer.observe(runway.current!)
    return () => observer.disconnect()
  }, [])

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (min-height: 560px)', () => {
        const panels = gsap.utils.toArray<HTMLElement>('[data-panel]')
        const starts = [0, beats.toBackend[1] - 8, beats.toData[1] - 8, beats.together[1] - 8]
        const ends = [beats.toBackend[0] + 1, beats.toData[0] + 1, beats.together[0] + 1, 101]

        const tl = gsap.timeline({
          defaults: { ease: 'power2.out' },
          scrollTrigger: {
            trigger: runway.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5,
          },
          onUpdate: () => {
            const now = tl.time()
            morph.progress = now
            invalidateMorph()
            const step = starts.findLastIndex((start) => now >= start - 4)
            setActive(Math.max(0, step))
          },
        })

        panels.forEach((panel, i) => {
          const q = gsap.utils.selector(panel)
          const at = starts[i]
          if (i > 0) tl.fromTo(panel, { opacity: 0 }, { opacity: 1, duration: 2 }, at)
          if (i > 0) tl.fromTo(q('[data-caption]'), { y: 40 }, { y: 0, duration: 5 }, at)
          const items = q('[data-skill]')
          if (items.length) {
            tl.fromTo(q('[data-leader]'), { scaleX: 0 }, { scaleX: 1, duration: 3.5, stagger: 0.7 }, at + 2)
            tl.fromTo(q('[data-label]'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 3, stagger: 0.7 }, at + 3)
          }
          if (i < panels.length - 1) tl.to(panel, { opacity: 0, duration: 4, ease: 'power2.in' }, ends[i])
        })

        gsap.utils.toArray<HTMLElement>('[data-step-line]').forEach((line, i) => {
          const from = i === 0 ? 0 : starts[i] - 4
          const to = i === 3 ? 100 : starts[i + 1] - 4
          tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: to - from, ease: 'none' }, from)
        })
        // Keeps the timeline exactly 100 long, so its time is the progress.
        tl.set({}, {}, 100)

        return () => {
          morph.progress = 0
        }
      })
    },
    { scope: runway },
  )

  const goTo = (step: number) => {
    const box = runway.current!.getBoundingClientRect()
    const travel = box.height - window.innerHeight
    window.scrollTo({ top: window.scrollY + box.top + (travel * stops[step]) / 100, behavior: 'smooth' })
  }

  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-deep-black pt-20 lg:pt-36">
      <div className="gutter">
        <SectionHeading id="skills-title" title={site.skills.title} copy={site.skills.copy} />
      </div>

      <div ref={runway} className="mt-8 staged:h-[500svh]">
        <div className="px-[6vw] staged:sticky staged:px-0 staged:top-0 staged:h-svh staged:overflow-hidden">
          <div aria-hidden className="absolute inset-0 hidden staged:block">
            {steps.map((step, i) => (
              <div
                key={step.short}
                className="absolute inset-0 transition-opacity duration-1000"
                style={{
                  ...accentColor(step.color),
                  opacity: active === i ? 0.13 : 0,
                  background: 'radial-gradient(50svh 55svh at 50% 42%, var(--accent), transparent)',
                }}
              />
            ))}
            {/* Stills of the same sculpture: shown until the 3D is ready, or instead of it */}
            <div className={figureClass}>
              {/* They leave only once the 3D has faded in over them, so the figure never blinks. */}
              <div className={`absolute inset-0 mix-blend-lighten transition-opacity duration-500 ${fade} ${ready ? 'opacity-0 delay-600' : ''}`}>
                {steps.map((step, i) => (
                  <img
                    key={step.short}
                    src={`/skills/${i + 1}.webp`}
                    alt=""
                    loading="lazy"
                    className={`absolute top-0 left-1/2 aspect-square h-full max-w-none -translate-x-1/2 mix-blend-lighten transition-opacity duration-650 ${active === i ? '' : 'opacity-0'}`}
                  />
                ))}
              </div>
              {live && (
                <div className={`absolute inset-0 transition-opacity duration-700 ${fade} ${ready ? '' : 'opacity-0'}`}>
                  <Sculpture
                    onReady={() => setReady(true)}
                    onLost={() => {
                      setReady(false)
                      setLive(false)
                    }}
                  />
                </div>
              )}
            </div>
            <div className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-linear-to-t from-deep-black from-25% to-transparent lg:block" />
            <div className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-deep-black from-50% to-transparent" />
          </div>

          {layers.map((layer, i) => {
            return (
              <div
                key={layer.id}
                data-panel
                style={accentColor(layer.color)}
                // Tabbing to a link in a hidden step brings that step into view.
                onFocus={() => active !== i && runway.current!.offsetHeight > window.innerHeight * 4 && goTo(i)}
                className={`${panelClass} ${i > 0 ? 'staged:opacity-0' : ''} ${active === i ? '' : 'staged:pointer-events-none'}`}
              >
                <img src={`/skills/${i + 1}.webp`} alt="" loading="lazy" className="aspect-square w-full staged:hidden" />
                <div data-caption className={captionClass}>
                  <h3 className={`${titleClass} text-(--accent)`}>{layer.title}</h3>
                  <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 max-sm:text-[0.9375rem] staged:hidden">
                    {layer.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                  {/* On narrow screens each project has its own line. */}
                  <div className="mt-4 flex gap-4 text-stone-gray max-sm:text-[0.9375rem] staged:justify-center staged:max-lg:mt-2 staged:max-lg:flex-col staged:max-lg:gap-0 lg:gap-1.5">
                    <span className="shrink-0 py-1">Used in </span>
                    <p>
                    {layer.usedIn.map((slug, n) => (
                      <span key={slug} className="max-lg:block">
                        {n > 0 && <span className="max-lg:sr-only"> and </span>}
                        <Link href={`/work/${slug}`} className="inline-block py-1 text-(--accent) underline underline-offset-4">
                          {getProject(slug)!.title}
                        </Link>
                      </span>
                    ))}
                    </p>
                  </div>
                </div>

                {/* The same skills, placed around the figure and tied to it */}
                <ul className={`${figureClass} hidden [container-type:size] staged:block`}>
                  {layer.skills.map((skill, n) => {
                    const left = n % 2 === 0
                    const { row, edge } = rows[Math.floor(n / 2)]
                    return (
                      <li
                        key={skill}
                        data-skill
                        style={{ top: row, '--edge': `calc(50% + ${edge})`, '--side': 'max(6vw, calc((100vw - 1440px) / 2))' } as CSSProperties}
                        className={`absolute flex gap-1.5 max-lg:flex-col lg:items-center lg:gap-5 ${left ? 'right-(--edge) left-(--side)' : 'right-(--side) left-(--edge) max-lg:items-end lg:flex-row-reverse'}`}
                      >
                        <span data-label className="text-[clamp(0.8125rem,3.5vw,1.25rem)] whitespace-nowrap max-lg:[text-shadow:0_0_6px_var(--color-deep-black),0_0_3px_var(--color-deep-black)] xl:text-2xl">
                          {skill}
                        </span>
                        <span
                          aria-hidden
                          data-leader
                          className={`relative h-px bg-(--accent)/60 max-lg:w-full lg:flex-1 after:absolute after:-top-0.75 after:size-1.75 after:rounded-full after:bg-(--accent) ${left ? 'origin-left after:right-0' : 'origin-right after:left-0'}`}
                        />
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}

          <div
            data-panel
            onFocus={() => active !== 3 && runway.current!.offsetHeight > window.innerHeight * 4 && goTo(3)}
            className={`${panelClass} staged:opacity-0 ${active === 3 ? '' : 'staged:pointer-events-none'}`}
          >
            <img src="/skills/4.webp" alt="" loading="lazy" className="aspect-square w-full staged:hidden" />
            <div data-caption className={captionClass}>
              <h3 className={titleClass}>{site.skills.finale.title}</h3>
              <p className="mt-3 text-lg short:mt-2 short:text-[0.9375rem]">{site.skills.finale.copy}</p>
              <Link href={site.cta.href} className="button-primary mt-6 short:mt-4">
                {site.cta.label}
              </Link>
            </div>
          </div>

          <ol className="gutter absolute inset-x-0 top-17 hidden grid-cols-4 gap-3 staged:grid lg:top-20 lg:gap-8">
            {steps.map((step, i) => (
              <li key={step.short} style={accentColor(step.color)}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={active === i ? 'step' : undefined}
                  className="relative min-h-11 w-full text-left text-xs text-stone-gray transition-colors hover:text-bone aria-[current]:text-(--accent) sm:text-sm"
                >
                  <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line-strong" />
                  <span aria-hidden data-step-line className="absolute inset-x-0 -top-px h-0.5 origin-left bg-(--accent)" />
                  {step.short}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
