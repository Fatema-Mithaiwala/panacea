'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { projects } from '@/data/projects'
import { site } from '@/data/site'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const features = projects.slice(0, 3)
const index = projects.slice(3)

// Image column, then text column, for each of the three spreads.
const spreads = [
  ['lg:col-span-8 lg:col-start-1', 'lg:col-span-3 lg:col-start-10 lg:self-end'],
  ['lg:col-span-7 lg:col-start-6', 'lg:col-span-4 lg:col-start-1 lg:row-start-1 lg:self-center'],
  ['lg:col-span-8 lg:col-start-2', 'lg:col-span-3 lg:col-start-10 lg:self-start lg:pt-10'],
]

export function Works() {
  const root = useRef<HTMLElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState<number | null>(null)
  const [loaded, setLoaded] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('[data-cover]').forEach((cover) => {
          // Opens from a thin slit, like a shutter.
          gsap.from(cover, {
            clipPath: 'inset(49% 0% 49% 0%)',
            duration: 1.3,
            ease: 'power4.inOut',
            scrollTrigger: { trigger: cover, start: 'top 78%', once: true },
          })
          gsap.fromTo(
            cover.querySelector('img'),
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: { trigger: cover, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
      })
      mm.add('(hover: hover) and (pointer: fine)', () => {
        const x = gsap.quickTo(preview.current, 'x', { duration: 0.5, ease: 'power3.out' })
        const y = gsap.quickTo(preview.current, 'y', { duration: 0.5, ease: 'power3.out' })
        const list = root.current!.querySelector('[data-index]')!
        const move = (event: Event) => {
          const { clientX, clientY } = event as PointerEvent
          x(Math.min(clientX + 36, window.innerWidth - 380))
          y(Math.min(Math.max(clientY - 130, 80), window.innerHeight - 290))
        }
        list.addEventListener('pointermove', move)
        return () => list.removeEventListener('pointermove', move)
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="works" aria-labelledby="works-title" className="overflow-x-clip py-20 lg:py-36">
      <div className="gutter">
        <SectionHeading id="works-title" title={site.works.title} copy={site.works.copy} />

        <div className="mt-14 grid gap-20 lg:mt-24 lg:gap-36">
          {features.map((project, i) => (
            <article key={project.id} className="group relative grid gap-6 lg:grid-cols-12 lg:gap-x-8">
              <div data-cover className={`relative aspect-4/3 overflow-hidden lg:aspect-3/2 ${spreads[i][0]}`}>
                <Image
                  src={project.coverImage}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 88vw, 60vw"
                  className="scale-115 object-cover transition-[scale] duration-1000 ease-standard motion-safe:group-hover:scale-120"
                />
              </div>
              <div className={spreads[i][1]}>
                <h3 className="font-display text-3xl font-light tracking-[0.08em] lg:text-4xl">
                  <Link
                    href={`/work/${project.slug}`}
                    className="transition-colors duration-350 group-hover:text-ice-blue after:absolute after:inset-0"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-2 text-stone-gray">
                  {project.category}, {project.year}
                </p>
                <p className="mt-5 leading-relaxed lg:text-lg">{project.description}</p>
              </div>
            </article>
          ))}
        </div>

        <h3 className="mt-24 text-lg text-stone-gray lg:mt-40">{site.works.more}</h3>
      </div>

      <ul data-index className="mt-6 border-t border-line-subtle" onPointerEnter={() => setLoaded(true)} onPointerLeave={() => setShown(null)}>
        {index.map((project, i) => (
          <li key={project.id} className="border-b border-line-subtle">
            <Link
              href={`/work/${project.slug}`}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setShown(i)}
              className="group gutter flex items-center gap-5 py-5 -outline-offset-4 lg:py-7"
            >
              <span className="relative aspect-4/3 w-24 shrink-0 overflow-hidden [@media(hover:hover)]:lg:hidden">
                <Image src={project.coverImage} alt="" fill sizes="96px" className="object-cover" />
              </span>
              <span className="flex flex-1 flex-col gap-1 lg:flex-row lg:items-baseline lg:justify-between lg:gap-8">
                <span className="font-display text-xl font-light tracking-[0.08em] transition duration-350 ease-standard group-hover:text-ice-blue lg:text-4xl motion-safe:lg:group-hover:translate-x-4">
                  {project.title}
                </span>
                <span className="text-sm text-stone-gray lg:text-base">
                  {project.category}, {project.year}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Follows the pointer over the list. Touch screens get the small images in the rows instead. */}
      <div
        ref={preview}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-30 hidden aspect-4/3 w-85 overflow-hidden transition-opacity duration-350 [@media(hover:hover)]:lg:block ${shown === null ? 'opacity-0' : 'opacity-100'}`}
      >
        {loaded &&
          index.map((project, i) => (
            <Image
              key={project.id}
              src={project.coverImage}
              alt=""
              fill
              sizes="340px"
              loading="eager"
              className={`object-cover transition-[clip-path] duration-650 ease-standard motion-reduce:transition-none ${shown === i ? 'z-10 [clip-path:inset(0)]' : '[clip-path:inset(50%_0)]'}`}
            />
          ))}
      </div>
    </section>
  )
}
