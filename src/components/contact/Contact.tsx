'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { site } from '@/data/site'
import { ContactPanel } from './ContactPanel'
import { Knot } from './Knot'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** The end of the home page: three layers, one knot, and the form. */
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
    <section ref={root} id="contact" aria-labelledby="contact-title" className="flex min-h-svh flex-col justify-center bg-linear-to-b from-deep-black via-black-basalt to-obsidian pt-15 pb-4 lg:pt-18 lg:pb-8">
      <div className="gutter w-full">
        <ContactPanel>
          <Knot className="mx-auto mb-3 block h-[min(11svh,8rem)] w-auto lg:mx-0 lg:mb-6 lg:h-[15svh] [@media(max-height:719px)]:max-lg:hidden" />
          <h2 id="contact-title" className="font-display text-[1.875rem] leading-[1.1] font-light tracking-[0.02em] text-balance max-lg:text-center lg:text-[clamp(2.5rem,4vw,4rem)]">
            {site.contact.closing}
          </h2>
        </ContactPanel>
      </div>
    </section>
  )
}
