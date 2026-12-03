'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { type FounderColor, getFounder } from '@/data/founders'
import { pillars } from '@/data/services'
import { site } from '@/data/site'
import { canRunScene } from '@/lib/canRunScene'
import { founderColor } from '@/lib/founderColor'
import { beats, invalidateMorph, morph, stops } from './morph'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const Sculpture = dynamic(() => import('./Sculpture'), { ssr: false })

// Where each service sits beside the figure on wide screens, and how close its line comes to the middle.
const rows = [
  { row: '27%', edge: '11.5svh' },
  { row: '43%', edge: '9.5svh' },
  { row: '59%', edge: '7.2svh' },
]

const steps: { short: string; color: FounderColor }[] = [
  ...pillars.map((pillar) => ({ short: pillar.short, color: getFounder(pillar.lead)!.color })),
  { short: site.services.finale.short, color: 'bone' },
]

const titleClass =
  'font-display text-[clamp(1.75rem,4.6vw,4.75rem)] leading-[1.1] font-light tracking-[0.02em] text-balance'
const panelClass =
  'relative grid items-center gap-8 py-12 sm:grid-cols-2 sculpt:absolute sculpt:inset-0 sculpt:block sculpt:py-0'
const captionClass =
  'sculpt:absolute sculpt:inset-x-0 sculpt:bottom-20 sculpt:px-[6vw] sculpt:lg:bottom-[7svh] sculpt:lg:text-center'

/**
 * One sculpture that is rebuilt for each field as the visitor scrolls. With
 * reduced motion or a very short screen it is a plain list with still images.
 */
export function Services() {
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
        const starts = [0, beats.toTechnology[1] - 4, beats.toClient[1] - 4, beats.together[1] - 5]
        const ends = [beats.toTechnology[0] - 1, beats.toClient[0] - 1, beats.together[0] - 1, 101]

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
          const items = q('[data-service]')
          if (items.length) {
            tl.fromTo(q('[data-leader]'), { scaleX: 0 }, { scaleX: 1, duration: 3.5, stagger: 0.7 }, at + 0.5)
            tl.fromTo(q('[data-label]'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 3, stagger: 0.7 }, at + 1.5)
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
    <section id="services" aria-labelledby="services-title" className="bg-deep-black pt-20 lg:pt-36">
      <div className="gutter">
        <SectionHeading id="services-title" title={site.services.title} copy={site.services.copy} />
      </div>

      <div ref={runway} className="mt-8 sculpt:h-[500svh]">
        <div className="px-[6vw] sculpt:sticky sculpt:px-0 sculpt:top-0 sculpt:h-svh sculpt:overflow-hidden">
          <div aria-hidden className="absolute inset-0 hidden sculpt:block">
            {steps.map((step, i) => (
              <div
                key={step.short}
                className="absolute inset-0 transition-opacity duration-1000"
                style={{
                  ...founderColor(step.color),
                  opacity: active === i ? 0.13 : 0,
                  background: 'radial-gradient(50svh 55svh at 50% 42%, var(--founder), transparent)',
                }}
              />
            ))}
            {/* Stills of the same sculpture: shown until the 3D is ready, or instead of it */}
            {!ready &&
              steps.map((step, i) => (
                <img
                  key={step.short}
                  src={`/services/${i + 1}.webp`}
                  alt=""
                  loading="lazy"
                  className={`absolute top-0 left-1/2 h-svh w-svh max-w-none -translate-x-1/2 mix-blend-lighten transition-opacity duration-650 max-lg:-translate-y-[14%] max-lg:scale-[0.667] ${active === i ? '' : 'opacity-0'}`}
                />
              ))}
            {live && (
              <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? '' : 'opacity-0'}`}>
                <Sculpture
                  onReady={() => setReady(true)}
                  onLost={() => {
                    setReady(false)
                    setLive(false)
                  }}
                />
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-deep-black from-45% to-transparent lg:h-1/2 lg:from-25%" />
            <div className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-deep-black from-50% to-transparent" />
          </div>

          {pillars.map((pillar, i) => {
            const lead = getFounder(pillar.lead)!
            return (
              <div
                key={pillar.title}
                data-panel
                style={founderColor(lead.color)}
                // Tabbing to a link in a hidden step brings that step into view.
                onFocus={() => active !== i && runway.current!.offsetHeight > window.innerHeight * 4 && goTo(i)}
                className={`${panelClass} ${i > 0 ? 'sculpt:opacity-0' : ''} ${active === i ? '' : 'sculpt:pointer-events-none'}`}
              >
                <img src={`/services/${i + 1}.webp`} alt="" loading="lazy" className="aspect-square w-full sculpt:hidden" />
                <div data-caption className={captionClass}>
                  <h3 className={`${titleClass} text-(--founder)`}>{pillar.title}</h3>
                  <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 sculpt:lg:hidden">
                    {pillar.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>
                  <p className="mt-5 text-stone-gray sculpt:lg:mt-3">
                    Led by{' '}
                    <Link href={`/people/${lead.slug}`} className="inline-block py-2 text-(--founder) underline underline-offset-4">
                      {lead.name}
                    </Link>
                  </p>
                </div>

                {/* Wide screens: the same services, placed around the figure and tied to it */}
                <ul className="hidden sculpt:lg:block">
                  {pillar.services.map((service, n) => {
                    const left = n % 2 === 0
                    const { row, edge } = rows[Math.floor(n / 2)]
                    return (
                      <li
                        key={service}
                        data-service
                        style={{ top: row, '--edge': `calc(50% + ${edge})`, '--side': 'max(6vw, calc((100vw - 1440px) / 2))' } as CSSProperties}
                        className={`absolute flex items-center gap-5 ${left ? 'right-(--edge) left-(--side)' : 'right-(--side) left-(--edge) flex-row-reverse'}`}
                      >
                        <span data-label className="text-xl xl:text-2xl">
                          {service}
                        </span>
                        <span
                          aria-hidden
                          data-leader
                          className={`relative h-px flex-1 bg-(--founder)/60 after:absolute after:-top-0.75 after:size-1.75 after:rounded-full after:bg-(--founder) ${left ? 'origin-left after:right-0' : 'origin-right after:left-0'}`}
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
            className={`${panelClass} sculpt:opacity-0 ${active === 3 ? '' : 'sculpt:pointer-events-none'}`}
          >
            <img src="/services/4.webp" alt="" loading="lazy" className="aspect-square w-full sculpt:hidden" />
            <div data-caption className={captionClass}>
              <h3 className={titleClass}>{site.services.finale.title}</h3>
              <p className="mt-3 text-lg">{site.services.finale.copy}</p>
              <Link href={site.cta.href} className="button-primary mt-6">
                {site.cta.label}
              </Link>
            </div>
          </div>

          <ol className="gutter absolute inset-x-0 top-17 hidden grid-cols-4 gap-3 sculpt:grid lg:top-20 lg:gap-8">
            {steps.map((step, i) => (
              <li key={step.short} style={founderColor(step.color)}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={active === i ? 'step' : undefined}
                  className="relative min-h-11 w-full text-left text-xs text-stone-gray transition-colors hover:text-bone aria-[current]:text-(--founder) sm:text-sm"
                >
                  <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line-strong" />
                  <span aria-hidden data-step-line className="absolute inset-x-0 -top-px h-0.5 origin-left bg-(--founder)" />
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
