'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { site } from '@/data/site'
import { braidPath, threadColors } from '@/lib/threads'

gsap.registerPlugin(useGSAP, ScrollTrigger)

function Threads({ vertical = false }: { vertical?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" fill="none">
      {threadColors.map((color, k) => (
        <path key={color} d={braidPath(k, vertical)} stroke={color} strokeWidth={2} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}

/**
 * Wide screens: the section is held while the lines travel sideways and weave.
 * Small or short screens, and reduced motion: the same braid runs down the page.
 */
export function Journey() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)', () => {
        const distance = () => track.current!.scrollWidth - window.innerWidth
        gsap
          .timeline({
            defaults: { ease: 'none', duration: 1 },
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(track.current, { x: () => -distance() }, 0)
          .fromTo('[data-threads-wide]', { clipPath: 'inset(-20% 86% -20% 0%)' }, { clipPath: 'inset(-20% 0% -20% 0%)' }, 0)
      })
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-threads-tall]',
          { clipPath: 'inset(0% -20% 95% -20%)' },
          {
            clipPath: 'inset(0% -20% 0% -20%)',
            ease: 'none',
            scrollTrigger: { trigger: '[data-threads-tall]', start: 'top 65%', end: 'bottom 65%', scrub: true },
          },
        )
      })

      // Holding the section makes the page longer, so a link straight to a later section needs a second look.
      const hash = window.location.hash
      if (hash === '#about' || hash === '#contact') {
        ScrollTrigger.refresh()
        requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'instant' }))
      }
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="journey"
      aria-labelledby="journey-title"
      className="overflow-hidden bg-deep-black py-20 lg:py-36 wide-motion:flex wide-motion:h-svh wide-motion:flex-col wide-motion:pt-28 wide-motion:pb-14"
    >
      <div className="gutter">
        <SectionHeading id="journey-title" title={site.journey.title} copy={site.journey.copy} />
      </div>

      <div
        ref={track}
        className="gutter relative mt-14 flex gap-8 wide-motion:mt-8 wide-motion:min-h-0 wide-motion:w-[230vw] wide-motion:flex-1 wide-motion:flex-col wide-motion:gap-6 wide-motion:px-0"
      >
        <div aria-hidden data-threads-tall className="relative w-16 shrink-0 sm:w-24 wide-motion:hidden">
          <Threads vertical />
        </div>
        <div aria-hidden data-threads-wide className="relative hidden min-h-0 flex-1 wide-motion:block">
          <Threads />
        </div>
        <ol className="flex-1 wide-motion:flex wide-motion:flex-none wide-motion:pl-[6vw]">
          {site.journey.steps.map((step, i) => (
            <li key={step.title} className="pb-20 last:pb-4 wide-motion:w-[44vw] wide-motion:pb-0">
              <p aria-hidden className="font-mono text-sm text-ice-blue">
                0{i + 1}
              </p>
              <h3 className="mt-2 font-display text-3xl font-light tracking-[0.06em] lg:text-5xl">{step.title}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-stone-gray lg:text-lg">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
