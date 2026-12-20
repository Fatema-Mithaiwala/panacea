'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { experience } from '@/data/resume'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** Every job on wide screens, with its achievements beside it. Phones get JobRecord. */
export function WorkList() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
        // Each achievement lights up as it reaches the reading line.
        gsap.utils.toArray<HTMLElement>('[data-achievement]').forEach((row) => {
          const scrollTrigger = { trigger: row, start: 'top 88%', end: 'top 58%', scrub: 0.4 }
          gsap.from(row.children, { opacity: 0.25, ease: 'none', scrollTrigger })
          gsap.fromTo(row.querySelector('[data-rule]'), { scaleX: 0, opacity: 1 }, { scaleX: 1, ease: 'none', scrollTrigger: { ...scrollTrigger } })
        })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="gutter py-32 max-lg:hidden">
      <h3 className="font-display text-5xl font-light">Work</h3>
      {experience.map((job) => (
        <article key={job.id} className="mt-20 grid grid-cols-12 gap-8">
          {/* Stays beside the achievements while they scroll past */}
          <div className="sticky top-32 col-span-4 self-start">
            <h4 className="font-display text-3xl text-ice-blue">{job.company}</h4>
            <p className="mt-2 text-lg">{job.role}</p>
            <p className="mt-1 text-stone-gray">{job.period}</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-stone-gray">{job.stack.join(', ')}</p>
          </div>
          <ul className="col-span-7 col-start-6">
            {job.highlights.map(({ title, text }) => (
              <li key={title} data-achievement className="relative py-9">
                <span aria-hidden data-rule className="absolute inset-x-0 top-0 h-px origin-left bg-line-strong" />
                <h5 className="font-display text-4xl font-light">{title}</h5>
                <p className="mt-2 max-w-lg text-lg leading-relaxed text-stone-gray">{text}</p>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}
