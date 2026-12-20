'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useEffect, useRef } from 'react'
import { playCue } from '@/components/sound/cues'
import { site } from '@/data/site'
import { threadColors } from '@/lib/threads'
import { face, heading, position, trail } from './flight'

gsap.registerPlugin(useGSAP)

/** How big the plane is in the air. */
const SIZE = 1.1

/** How far the threads stand apart in the air, and once they settle. */
const WIDE = 14
const CALM = 6

/** From the tail, where the threads are tied, to the nose. */
const LENGTH = 54

const faces = [
  { name: 'far', fill: 'var(--color-stone-gray)' },
  { name: 'keel', fill: 'var(--color-muted-slate)' },
  { name: 'near', fill: 'var(--color-bone)' },
] as const

const place = (t: number, angle: number, scale: number) => {
  const [x, y] = position(t)
  return `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)}) scale(${scale.toFixed(3)})`
}

/**
 * Takes the form's place once the message is on its way: the letter folds into
 * a paper plane, loops with the three threads behind it, and comes to rest.
 * What is rendered here is that last moment, which is all reduced motion shows.
 */
export function Sent({ onAgain }: { onAgain: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    // The form was taller, so the scene may have ended up off screen.
    root.current?.scrollIntoView({ block: 'center', behavior: 'instant' })
    title.current?.focus({ preventScroll: true })
  }, [])

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(root)
        const plane = q('[data-plane]')[0]
        const threads = q('[data-thread]')
        const polygons = q('[data-face]')
        const state = { t: 0, fold: 0, turn: 0, scale: 1.15, width: WIDE }

        const draw = () => {
          // The letter stands upright, then turns into the direction of flight.
          const angle = -90 + (heading(state.t) + 90) * state.turn
          plane.setAttribute('transform', place(state.t, angle, state.scale))
          polygons.forEach((polygon, i) => polygon.setAttribute('points', face(faces[i].name, state.fold)))
          threads.forEach((thread, k) => thread.setAttribute('d', trail(k, state.t, state.width)))
        }
        draw()

        gsap
          .timeline({ onUpdate: draw })
          // The letter, with its lines being written
          .fromTo(plane, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'none' }, 0)
          .from(state, { scale: 0.8, duration: 0.7, ease: 'power3.out' }, 0)
          .fromTo('[data-ink]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.35, stagger: 0.12, ease: 'power1.inOut' }, 0.2)
          // Folded
          .to('[data-ink]', { opacity: 0, duration: 0.3 }, 1)
          .to(state, { fold: 2, duration: 0.95, ease: 'power1.inOut' }, 1)
          // One side turns from the light as it folds.
          .from('[data-face="far"]', { fill: '#E8F3F6', duration: 0.6, ease: 'power1.in' }, 1)
          .to(state, { turn: 1, scale: SIZE, duration: 0.85, ease: 'power2.inOut' }, 1.15)
          // Flown
          .call(() => playCue('resolve'), undefined, 2)
          .to(state, { t: 1, duration: 2.3, ease: 'sine.inOut' }, 1.95)
          .to(state, { width: CALM, duration: 1.4, ease: 'power2.out' }, 3.7)
          .fromTo('[data-line]', { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, 2.3)
          .fromTo('[data-after]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }, 2.7)
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} data-sent className="text-center">
      <svg aria-hidden viewBox="0 0 640 290" fill="none" className="mx-auto block max-h-[42svh] w-full overflow-visible">
        <defs>
          {threadColors.map((color, k) => (
            // The oldest part of each thread thins out into the dark.
            <linearGradient key={color} id={`trail-${k}`} gradientUnits="userSpaceOnUse" x1={70} y1={0} x2={230} y2={0}>
              <stop offset="0" stopColor={color} stopOpacity={0} />
              <stop offset="1" stopColor={color} />
            </linearGradient>
          ))}
        </defs>
        {threadColors.map((color, k) => (
          <path key={color} data-thread d={trail(k, 1, CALM)} stroke={`url(#trail-${k})`} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
        ))}
        <g data-plane transform={place(1, heading(1), SIZE)}>
          <g transform={`translate(${LENGTH} 0)`}>
            {faces.map(({ name, fill }) => (
              <polygon key={name} data-face={name} points={face(name, 2)} style={{ fill }} />
            ))}
            <g stroke="var(--color-steel-blue)" strokeWidth={2.5} strokeDasharray="1 1" strokeDashoffset={1}>
              {[26, 12, 24, -4].map((end, i) => (
                <path key={i} data-ink pathLength={1} d={`M${-46 - i * 13} -26V${end}`} />
              ))}
            </g>
          </g>
        </g>
      </svg>
      <h2 ref={title} tabIndex={-1} className="mt-6 overflow-hidden pb-1 font-display text-4xl leading-tight font-light outline-none lg:text-6xl">
        <span data-line className="block">
          {site.contact.sent.title}
        </span>
      </h2>
      <p data-after className="mx-auto mt-3 max-w-md text-lg text-balance leading-relaxed text-stone-gray">
        {site.contact.sent.copy}
      </p>
      {/* Wrapped, because the button has transitions of its own. */}
      <div data-after className="mt-8">
        <button type="button" onClick={onAgain} className="button-secondary">
          Write another
        </button>
      </div>
    </div>
  )
}
