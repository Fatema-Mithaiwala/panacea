'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import { Hanging, type HangingHandle } from '@/components/Hanging'
import { Badge } from '@/components/portfolio/Badge'
import { site } from '@/data/site'
import { accentColor } from '@/lib/accentColor'
import { swings } from '@/lib/pendulum'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/** The three threads, one per quality in turn. */
const threads = ['ice-blue', 'sand-touch', 'bone'] as const

/** One badge on one lanyard, and the person it belongs to. */
export function About() {
  const root = useRef<HTMLElement>(null)
  const badge = useRef<HangingHandle>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        // The badge drops in on its line, and the stop sets it swinging.
        gsap.from('[data-badge-drop]', {
          yPercent: -115,
          duration: 1.25,
          ease: 'back.out(1.1)',
          scrollTrigger: { trigger: root.current, start: 'top 60%' },
          onStart: () => badge.current?.kick(26),
        })

        // Scrolling moves the rail it hangs from.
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
            if (Math.abs(push) > 0.6) badge.current?.kick(push)
          },
        })

        // Each quality is underlined by its own thread.
        gsap.from('[data-rule]', {
          scaleX: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power3.inOut',
          scrollTrigger: { trigger: '[data-traits]', start: 'top 85%' },
        })

        // Without a mouse, each quality lights up as it passes the middle of the screen.
        if (matchMedia('(hover: none)').matches) {
          gsap.utils.toArray<HTMLElement>('[data-traits] li').forEach((trait, i) => {
            ScrollTrigger.create({
              trigger: trait,
              start: 'top 60%',
              end: 'bottom 60%',
              onToggle: ({ isActive }) => {
                trait.toggleAttribute('data-lit', isActive)
                if (isActive) badge.current?.kick(i % 2 ? -28 : 28)
              },
            })
          })
        }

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
    <section ref={root} id="about" aria-labelledby="about-title" className="relative overflow-hidden border-t border-line-strong pb-24 lg:pb-12">
      <div className="gutter grid gap-14 lg:min-h-[calc(100svh-3rem)] lg:grid-cols-12 lg:gap-8">
        <div style={accentColor('ice-blue')} className="mx-auto w-full max-w-85 lg:max-w-[min(21.25rem,46svh)] [clip-path:inset(0_-50vw_-20rem)] lg:col-span-4 lg:mx-0">
          <div data-badge-drop>
            <Hanging ref={badge} config={swings[0]} lineLength="clamp(4.5rem, 15svh, 10rem)" interactive>
              <Badge />
            </Hanging>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 lg:self-center lg:pt-20">
          <h2 id="about-title" className="text-lg text-stone-gray">
            {site.about.title}
          </h2>
          <p data-statement className="mt-3 font-display text-[clamp(2rem,3.3vw,3.5rem)] leading-tight font-light">
            {site.about.statement.split(' ').map((word, i) => (
              <span key={i} data-word>
                {word}{' '}
              </span>
            ))}
          </p>
          <ul data-traits className="mt-10 lg:mt-[clamp(1.25rem,4svh,3rem)]">
            {site.about.traits.map((trait, i) => (
              <li
                key={trait.name}
                style={accentColor(threads[i % threads.length])}
                onPointerEnter={(event) => event.pointerType === 'mouse' && badge.current?.kick(i % 2 ? -14 : 14)}
                className="group relative grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[12rem_1fr] lg:py-[clamp(0.5rem,1.55svh,1.25rem)] sm:items-baseline"
              >
                <span data-rule aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-(--accent) opacity-45 transition-opacity duration-350 group-hover:opacity-100 group-data-lit:opacity-100" />
                <h3 className="font-display text-xl transition-[color,translate] duration-350 ease-standard group-hover:text-(--accent) group-data-lit:translate-x-2 group-data-lit:text-(--accent) motion-safe:group-hover:translate-x-2">{trait.name}</h3>
                <p className="leading-relaxed text-balance text-stone-gray">{trait.text}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8 border-t border-line-strong pt-6">
            <dl className="flex flex-wrap gap-x-10 gap-y-5">
              {site.about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-sm text-stone-gray">{fact.label}</dt>
                  <dd className="mt-1">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <a href={site.resume.href} download className="button-secondary">
              {site.resume.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
