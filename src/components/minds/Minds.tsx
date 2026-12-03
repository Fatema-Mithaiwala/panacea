'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { type CSSProperties, useRef, useState } from 'react'
import { Hanging, type HangingHandle } from '@/components/Hanging'
import { founders } from '@/data/founders'
import { site } from '@/data/site'
import { founderColor } from '@/lib/founderColor'
import { swings } from '@/lib/pendulum'
import { IdCard } from './IdCard'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Three different heights on desktop, one per founder.
const lines = ['clamp(5rem, 15vh, 10rem)', 'clamp(9rem, 27vh, 17rem)', 'clamp(3rem, 8vh, 6rem)']

export function Minds() {
  const root = useRef<HTMLElement>(null)
  const cards = useRef<(HangingHandle | null)[]>([])
  const [active, setActive] = useState<number | null>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        // Each card drops in on its line, and the stop sets it swinging.
        gsap.utils.toArray<HTMLElement>('[data-card]').forEach((node, i) => {
          gsap.from(node, {
            yPercent: -115,
            duration: 1.25,
            delay: window.innerWidth >= 1024 ? i * 0.14 : 0,
            ease: 'back.out(1.1)',
            scrollTrigger: { trigger: node.parentElement, start: 'top 72%', once: true },
            onStart: () => cards.current[i]?.kick([26, -20, 24][i % 3]),
          })
        })

        // Scrolling moves the rail the cards hang from.
        let last = 0
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const now = performance.now()
            if (now - last < 120) return
            last = now
            const push = gsap.utils.clamp(-7, 7, self.getVelocity() / 260)
            if (Math.abs(push) < 0.6) return
            cards.current.forEach((card, i) => card?.kick(push * [1, -0.7, 0.85][i % 3]))
          },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="minds" aria-labelledby="minds-title" className="relative overflow-hidden bg-black-basalt pb-20 lg:pb-32">
      {/* The light in the room takes the color of the card being looked at */}
      {founders.map((founder, i) => (
        <div
          key={founder.id}
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
          style={{
            ...founderColor(founder.color),
            opacity: active === i ? 0.16 : 0,
            background: `radial-gradient(46% 60% at ${[20, 50, 80][i]}% 62%, var(--founder), transparent)`,
          }}
        />
      ))}

      <div className="gutter relative grid gap-6 pt-20 pb-14 lg:grid-cols-12 lg:pt-32 lg:pb-20">
        <h2 id="minds-title" className="font-display text-(length:--text-display) leading-[1.1] font-light tracking-[0.04em] text-balance lg:col-span-7">
          {site.minds.title}
        </h2>
        <p className="max-w-md text-lg leading-relaxed text-stone-gray lg:col-span-4 lg:col-start-9 lg:self-end">
          {site.minds.copy}
        </p>
      </div>

      {/* The rail. Cards drop from behind it. */}
      <div className="relative border-t border-line-strong">
        <ul className="gutter grid justify-items-center gap-y-0 lg:grid-cols-3 lg:gap-x-[4vw]">
          {founders.map((founder, i) => (
            <li
              key={founder.id}
              style={{ ...founderColor(founder.color), '--line': lines[i % 3] } as CSSProperties}
              className="w-full max-w-85 [clip-path:inset(0_-50vw_-20rem)] [--drop:4.5rem] lg:[--drop:var(--line)]"
            >
              <div data-card>
                <Hanging
                  ref={(handle) => {
                    cards.current[i] = handle
                  }}
                  config={swings[i % swings.length]}
                  lineLength="var(--drop)"
                  interactive
                >
                  <IdCard
                    founder={founder}
                    onActive={(on) => setActive((current) => (on ? i : current === i ? null : current))}
                  />
                </Hanging>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
