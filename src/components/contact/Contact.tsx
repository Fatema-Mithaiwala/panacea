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
        gsap.utils.toArray<SVGElement>('[data-knot]').forEach((knot) => {
          gsap.fromTo(
            knot.querySelectorAll('path'),
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: knot, start: 'top 75%', end: 'bottom 55%', scrub: 0.6 } },
          )
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="contact" aria-label={site.contact.closing} className="flex min-h-svh flex-col justify-center bg-linear-to-b from-deep-black via-black-basalt to-obsidian pt-15 pb-4 lg:block lg:min-h-0 lg:from-black-basalt lg:from-50% lg:via-none lg:pt-0 lg:pb-36">
      {/* Wide screens: the knot and the heading open the section. Phones have their own inside the panel. */}
      <div className="gutter mb-24 max-lg:hidden">
        <Knot className="mx-auto block w-[28rem]" />
        <h2 className="mt-6 text-center font-display text-[clamp(2.25rem,5.6vw,5.75rem)] leading-[1.08] font-light tracking-[0.02em] text-balance">
          {site.contact.closing}
        </h2>
      </div>
      <div className="gutter w-full">
        <ContactPanel>
          <Knot className="mx-auto mb-3 block h-[min(11svh,8rem)] w-auto lg:hidden [@media(max-height:719px)]:hidden" />
          <h2 className="text-center font-display text-[1.875rem] leading-[1.1] font-light tracking-[0.02em] text-balance lg:hidden">
            {site.contact.closing}
          </h2>
        </ContactPanel>
      </div>
    </section>
  )
}
