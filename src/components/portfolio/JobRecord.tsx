'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type CSSProperties, useRef, useState } from 'react'
import type { ExperienceItem } from '@/data/resume'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * One job on one screen. Scrolling runs a light down the thread and opens the
 * achievements one after another. With reduced motion they are all open.
 */
export function JobRecord({ job, title }: { job: ExperienceItem; title?: string }) {
  const runway = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const count = job.highlights.length

  useGSAP(
    () => {
      // Must match the staged: classes below.
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (min-height: 560px)', () => {
        gsap.fromTo(
          '[data-fill]',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: runway.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.4,
              onUpdate: ({ progress }) => setActive(Math.min(count - 1, Math.floor(progress * count))),
            },
          },
        )
        gsap.from('[data-enter]', {
          opacity: 0,
          y: 28,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.07,
          scrollTrigger: { trigger: runway.current, start: 'top 55%' },
        })
      })
    },
    { scope: runway },
  )

  const goTo = (item: number) => {
    const box = runway.current!.getBoundingClientRect()
    const travel = box.height - window.innerHeight
    if (travel < window.innerHeight * 0.5) return
    window.scrollTo({ top: window.scrollY + box.top + (travel * (item + 0.5)) / count, behavior: 'smooth' })
  }

  return (
    <article ref={runway} style={{ '--runway': `${100 + count * 45}svh` } as CSSProperties} className="staged:h-(--runway)">
      <div className="gutter py-14 staged:sticky staged:top-0 staged:flex staged:h-svh staged:flex-col staged:justify-center staged:overflow-hidden staged:pt-16 staged:pb-6">
        {title && (
          <h3 data-enter className="mb-5 font-display short:mb-3 text-3xl font-light lg:mb-12 lg:text-5xl">
            {title}
          </h3>
        )}
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-8">
          <div data-enter className="lg:col-span-4">
            <h4 className="font-display text-2xl text-ice-blue lg:text-3xl">{job.company}</h4>
            <div className="mt-1 flex flex-wrap justify-between gap-x-4 lg:mt-2 lg:block">
              <p className="lg:text-lg">{job.role}</p>
              <p className="text-stone-gray lg:mt-1">{job.period}</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-gray lg:mt-5 lg:max-w-xs [@media(max-height:639px)]:max-lg:hidden">{job.stack.join(', ')}</p>
          </div>

          <ul className="relative pl-6 lg:col-span-7 lg:col-start-6 lg:pl-10">
            <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-line-strong" />
            <span aria-hidden data-fill className="absolute inset-y-0 left-0 w-px origin-top bg-ice-blue shadow-[0_0_10px_rgb(156_201_230/0.6)]" />
            {job.highlights.map(({ title: name, text }, i) => (
              <li key={name} data-enter>
                <h5>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={active === i ? 'step' : undefined}
                    className="min-h-11 w-full py-1.5 text-left font-display text-xl leading-tight font-light transition-[color,translate] duration-500 ease-standard lg:py-3 lg:text-3xl staged:text-stone-gray staged:hover:text-bone staged:aria-[current]:translate-x-1 staged:aria-[current]:text-ice-blue"
                  >
                    {name}
                  </button>
                </h5>
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-standard ${active === i ? '' : 'staged:grid-rows-[0fr] staged:opacity-0'}`}>
                  <div className="overflow-hidden">
                    <p className="max-w-lg pb-4 leading-relaxed text-bone/85 staged:pl-1 lg:text-lg">{text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
