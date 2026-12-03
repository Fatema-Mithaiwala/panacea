import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useRef } from 'react'
import { site } from '../data/content'

export function About() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-word]', {
          opacity: 0.15,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 60%',
            end: 'bottom 70%',
            scrub: true,
          },
        })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="about" className="px-6 py-40 md:px-12">
      <h2 className="sr-only">About</h2>
      <p className="max-w-5xl text-3xl leading-tight font-semibold md:text-6xl">
        {site.about.split(' ').map((word, i) => (
          <span key={i} data-word>
            {word}{' '}
          </span>
        ))}
      </p>
    </section>
  )
}
