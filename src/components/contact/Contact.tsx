'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { site } from '@/data/site'
import { knotPath, threadColors } from '@/lib/threads'
import { InquiryForm } from './InquiryForm'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function Contact() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-knot] path',
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: { trigger: '[data-knot]', start: 'top 75%', end: 'bottom 55%', scrub: 0.6 },
          },
        )
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="contact" aria-labelledby="contact-title" className="bg-linear-to-b from-black-basalt from-50% to-obsidian pb-24 lg:pb-36">
      {/* Three lines, one knot */}
      <svg data-knot aria-hidden viewBox="0 0 600 420" fill="none" className="mx-auto block w-[min(88vw,46rem)]">
        {threadColors.map((color, k) => (
          <g key={color} strokeDasharray="1 1">
            <path d={knotPath(k)} pathLength={1} stroke="var(--color-black-basalt)" strokeWidth={9} />
            <path d={knotPath(k)} pathLength={1} stroke={color} strokeWidth={3} />
          </g>
        ))}
      </svg>

      <div className="gutter">
        <h2 id="contact-title" className="mt-8 text-center font-display text-[clamp(2.25rem,6.4vw,6.5rem)] leading-[1.08] font-light tracking-[0.02em] whitespace-pre-line">
          {site.contact.title}
        </h2>
        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="max-w-sm text-lg leading-relaxed">{site.contact.copy}</p>
            <ul className="mt-8 space-y-1 text-lg">
              <li>
                <a href={`mailto:${site.email}`} className="inline-block py-2 text-ice-blue underline underline-offset-4 hover:text-bone">
                  {site.email}
                </a>
              </li>
              {site.social.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noreferrer" className="inline-block py-2 underline underline-offset-4 hover:text-ice-blue">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  )
}
