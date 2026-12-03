'use client'

import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { useState } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { getFounder } from '@/data/founders'
import { pillars } from '@/data/services'
import { site } from '@/data/site'
import { founderColor } from '@/lib/founderColor'

/** Three pillars set as type. One is open at a time, under its lead's line. */
export function Services() {
  const [open, setOpen] = useState(0)

  return (
    <section id="services" aria-labelledby="services-title" className="bg-obsidian py-20 lg:py-36">
      <div className="gutter">
        <SectionHeading id="services-title" title={site.services.title} copy={site.services.copy} />
      </div>

      <div className="mt-14 lg:mt-24">
        {pillars.map((pillar, i) => {
          const lead = getFounder(pillar.lead)!
          const isOpen = open === i
          return (
            <div key={pillar.title} style={founderColor(lead.color)} className="relative">
              <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line-strong" />
              <span
                aria-hidden
                className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-(--founder) transition-transform duration-1000 ease-standard motion-reduce:transition-none ${isOpen ? '' : 'scale-x-0'}`}
              />
              <h3>
                <button
                  type="button"
                  id={`pillar-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`pillar-panel-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className={`gutter w-full py-6 text-left font-display text-[clamp(1.75rem,5.6vw,5.25rem)] leading-[1.1] font-light tracking-[0.02em] transition-colors duration-350 -outline-offset-4 lg:py-8 ${isOpen ? 'text-(--founder)' : 'text-bone hover:text-(--founder)'}`}
                >
                  {pillar.title}
                </button>
              </h3>
              <div
                id={`pillar-panel-${i}`}
                role="region"
                aria-labelledby={`pillar-${i}`}
                // The sections below are pinned by position, so they need to know the page grew.
                onTransitionEnd={(e) => e.propertyName === 'grid-template-rows' && ScrollTrigger.refresh()}
                className={`grid transition-[grid-template-rows,visibility] duration-650 ease-standard motion-reduce:duration-1 ${isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
              >
                <div className="overflow-hidden">
                  <div className="gutter grid gap-8 pb-12 lg:grid-cols-12 lg:pb-20">
                    <ul className="grid gap-x-10 gap-y-3 text-lg sm:grid-cols-2 lg:col-span-7 lg:text-2xl lg:leading-relaxed">
                      {pillar.services.map((service) => (
                        <li key={service}>{service}</li>
                      ))}
                    </ul>
                    <p className="text-stone-gray lg:col-span-4 lg:col-start-9">
                      Led by{' '}
                      <Link href={`/people/${lead.slug}`} className="py-2 text-(--founder) underline underline-offset-4">
                        {lead.name}
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
        <span aria-hidden className="block h-px bg-line-strong" />
      </div>
    </section>
  )
}
