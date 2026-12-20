'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { skillCategories } from '@/data/resume'
import { site } from '@/data/site'
import { accentColor } from '@/lib/accentColor'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * Every skill from the resume. On wide screens they hang on five threads that fall at
 * different lengths. On phones each group is a run of large words under its own thread,
 * lit one after another by scrolling.
 */
export function SkillIndex() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // Must match the md: classes below.
      mm.add('(prefers-reduced-motion: no-preference) and (max-width: 767px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-column]').forEach((column) => {
          const q = gsap.utils.selector(column)
          gsap
            .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: column, start: 'top 88%', end: 'bottom 62%', scrub: 0.4 } })
            .from(q('[data-thread]'), { scaleX: 0, duration: 1 })
            .from(q('li'), { opacity: 0.18, duration: 0.3, stagger: { amount: 0.7 } }, 0)
        })
      })
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 768px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-column]').forEach((column, i) => {
          const q = gsap.utils.selector(column)
          gsap
            .timeline({
              delay: window.innerWidth >= 1024 ? i * 0.1 : 0,
              defaults: { ease: 'power3.out' },
              scrollTrigger: { trigger: column, start: 'top 80%' },
            })
            .from(q('[data-thread]'), { scaleY: 0, duration: 1.3 })
            .from(q('h4, li'), { opacity: 0, x: 14, duration: 0.6, stagger: 0.06 }, 0.2)
        })
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="gutter bg-deep-black py-20 lg:py-32">
      <h3 className="font-display text-3xl font-light lg:text-5xl">{site.skills.index}</h3>
      <div className="mt-10 grid gap-y-12 md:mt-12 md:grid-cols-3 md:gap-x-6 md:gap-y-14 lg:mt-20 lg:grid-cols-5">
        {skillCategories.map((category) => (
          <div key={category.id} data-column style={accentColor(category.color)} className="relative pt-5 md:pt-0 md:pb-6 md:pl-5">
            <span aria-hidden data-thread className="absolute inset-x-0 top-0 h-px origin-left bg-linear-to-r from-(--accent) to-transparent md:inset-x-auto md:inset-y-0 md:left-0 md:h-auto md:w-px md:origin-top md:bg-linear-to-b" />
            <h4 className="text-(--accent)">{category.label}</h4>
            <ul className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1 font-display text-[1.375rem] leading-snug font-light md:mt-5 md:block md:space-y-3 md:font-sans md:text-base md:leading-normal md:font-normal lg:text-lg">
              {category.skills.map((skill) => (
                <li key={skill} className="group">
                  {skill}
                  <span aria-hidden className="ml-2.5 text-(--accent) group-last:hidden md:hidden">
                    /
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
