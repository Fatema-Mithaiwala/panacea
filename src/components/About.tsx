'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { site } from '@/data/site'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-word]', {
          opacity: 0.22,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: '[data-statement]', start: 'top 80%', end: 'bottom 50%', scrub: true },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="gutter py-24 lg:py-40">
      <h2 id="about-title" className="text-lg text-stone-gray">
        {site.about.title}
      </h2>
      <p data-statement className="mt-6 max-w-6xl font-display text-[clamp(1.75rem,4.4vw,4.25rem)] leading-[1.22] font-light tracking-[0.01em]">
        {site.about.statement.split(' ').map((word, i) => (
          <span key={i} data-word>
            {word}{' '}
          </span>
        ))}
      </p>

      <div className="mt-16 grid gap-14 lg:mt-28 lg:grid-cols-12 lg:gap-8">
        <div className="max-w-xl space-y-6 text-lg leading-relaxed lg:col-span-6">
          <p>{site.about.story}</p>
          <p>{site.about.philosophy}</p>
        </div>
        <dl className="space-y-10 lg:col-span-5 lg:col-start-8">
          <div>
            <dt className="text-sand-touch">Mission</dt>
            <dd className="mt-2 text-lg leading-relaxed">{site.about.mission}</dd>
          </div>
          <div>
            <dt className="text-sand-touch">Vision</dt>
            <dd className="mt-2 text-lg leading-relaxed">{site.about.vision}</dd>
          </div>
          {site.about.values.map((value) => (
            <div key={value.title}>
              <dt className="text-sand-touch">{value.title}</dt>
              <dd className="mt-2 text-lg leading-relaxed">{value.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
