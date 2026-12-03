import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { motion } from 'motion/react'
import { useRef } from 'react'
import { projects } from '../data/content'

/** Pinned horizontal gallery on desktop, a plain vertical list on mobile or with reduced motion. */
export function Work() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLUListElement>(null)

  useGSAP(
    () => {
      gsap
        .matchMedia()
        .add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
          const distance = () => track.current!.scrollWidth - window.innerWidth
          gsap.to(track.current, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
        })
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="work"
      className="flex flex-col justify-center gap-8 overflow-hidden bg-ink py-24 text-paper md:motion-safe:h-svh md:motion-safe:py-0"
    >
      <h2 className="px-6 text-4xl font-bold md:px-12 md:text-5xl">Work</h2>
      <ul
        ref={track}
        className="flex flex-col gap-6 px-6 md:px-12 md:motion-safe:w-max md:motion-safe:flex-row"
      >
        {projects.map((project) => (
          <motion.li
            key={project.title}
            whileHover={{ y: -10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            style={{ backgroundColor: project.color }}
            className="flex h-[55svh] flex-col justify-end rounded-3xl p-8 text-ink md:motion-safe:w-[42vw]"
          >
            <h3 className="text-3xl font-bold md:text-5xl">{project.title}</h3>
            <p className="mt-2 text-lg">{project.summary}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
