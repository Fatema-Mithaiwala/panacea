'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState, ViewTransition } from 'react'
import { SectionHeading } from '@/components/SectionHeading'
import { getLayer, layers } from '@/data/layers'
import { projects } from '@/data/projects'
import { site } from '@/data/site'
import { accentColor } from '@/lib/accentColor'
import { followPointer } from '@/lib/pointer'
import { measureRoom, placeCover, type Room, STOPS, walk } from './gallery'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const captionClass =
  'staged:absolute staged:inset-x-(--edge) staged:top-[53svh] staged:max-lg:bottom-16 staged:max-lg:flex staged:max-lg:max-h-[27rem] staged:max-lg:flex-col staged:max-lg:items-center staged:max-lg:justify-center staged:max-lg:text-center staged:lg:right-auto staged:lg:top-[57%] staged:lg:w-[25vw] staged:lg:max-w-100 staged:lg:-translate-y-1/2'
const headingClass =
  'staged:lg:pointer-events-none staged:lg:sticky staged:lg:top-0 staged:lg:z-20 staged:lg:-mb-[100svh] staged:lg:h-svh staged:lg:pt-[max(5.5rem,12svh)] staged:lg:[&_h2]:text-[clamp(2.25rem,3.4vw,4rem)] staged:lg:[&_p]:mt-3 staged:lg:[&_p]:max-w-[25vw] staged:lg:[&_p]:text-base staged:lg:[&>div]:block [@media(max-height:779px)]:staged:lg:[&_p]:hidden'
const titleClass = 'font-display text-[clamp(1.75rem,2.7vw,3.25rem)] short:text-[1.375rem] leading-[1.15] font-light'
const frameClass =
  'relative aspect-4/3 border-6 border-obsidian bg-deep-black outline outline-line-strong staged:absolute staged:top-0 staged:left-0 staged:w-(--cover) staged:opacity-0 staged:will-change-transform lg:border-8'

/** The thread a cover hangs from, in its layer's color. */
const threadClass =
  'absolute bottom-full mb-1.5 hidden h-[60svh] will-change-[opacity] lg:mb-2 w-0.5 -translate-x-1/2 bg-(--accent) opacity-(--light) staged:block'
const glowClass =
  'absolute -inset-[35%] -z-10 hidden will-change-[opacity] bg-[radial-gradient(closest-side,var(--accent),transparent)] opacity-(--glow) staged:block'
const shadeClass =
  'pointer-events-none absolute -inset-2 hidden will-change-[opacity] bg-deep-black opacity-[calc((1-var(--light))*0.88)] staged:block'

/**
 * Projects from the resume, hung in one gallery. Scrolling walks the
 * visitor through it. With reduced motion it is a plain list in the same order.
 */
export function Works() {
  const runway = useRef<HTMLDivElement>(null)
  const screen = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference) and (min-height: 560px)', () => {
        const covers = gsap.utils.toArray<HTMLElement>('[data-cover]')
        const captions = gsap.utils.toArray<HTMLElement>('[data-caption]')
        const view = screen.current!
        const state = { position: 0, pointer: 0 }
        let room: Room
        let shown = -1

        const render = () => {
          const camera = walk(state.position)
          covers.forEach((cover, i) => {
            const place = placeCover(room, i - camera, state.pointer)
            cover.style.visibility = place ? 'visible' : 'hidden'
            if (!place) return
            const x = place.x - room.coverWidth / 2
            const y = place.y - room.coverWidth * 0.375
            cover.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${place.scale.toFixed(4)})`
            cover.style.opacity = place.opacity.toFixed(3)
            cover.style.setProperty('--light', place.light.toFixed(3))
            cover.style.setProperty('--glow', (place.light ** 3 * 0.22).toFixed(3))
          })
          captions.forEach((caption, i) => {
            const away = i - camera
            const seen = 1 - gsap.utils.clamp(0, 1, (Math.abs(away) - 0.12) / 0.26)
            caption.style.opacity = seen.toFixed(3)
            caption.style.transform = `translateY(${(away * 60).toFixed(1)}px)`
          })
          const now = Math.round(camera)
          if (now !== shown) {
            shown = now
            setActive(now)
          }
        }

        const measure = () => {
          room = measureRoom(view.clientWidth, view.clientHeight, covers[0].offsetWidth, captions[0].offsetLeft)
          render()
        }
        const observer = new ResizeObserver(measure)
        measure()
        observer.observe(view)

        gsap.to(state, {
          position: STOPS - 1,
          ease: 'none',
          onUpdate: render,
          scrollTrigger: { trigger: runway.current, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
        })

        const lean = gsap.quickTo(state, 'pointer', { duration: 0.8, ease: 'power3.out', onUpdate: render })
        const unfollow = followPointer((x) => lean(x), view)

        return () => {
          observer.disconnect()
          unfollow()
          // Only what was set here. React owns the stacking order.
          for (const node of [...covers, ...captions]) {
            for (const name of ['visibility', 'transform', 'opacity', '--light', '--glow']) node.style.removeProperty(name)
          }
        }
      })
    },
    { scope: runway },
  )

  const goTo = (stop: number) => {
    const box = runway.current!.getBoundingClientRect()
    const travel = box.height - window.innerHeight
    window.scrollTo({ top: window.scrollY + box.top + (travel * stop) / (STOPS - 1), behavior: 'smooth' })
  }

  // Tabbing to a project that is further along walks there.
  const onFocus = (stop: number) => () => {
    if (active !== stop && runway.current!.offsetHeight > window.innerHeight * 5) goTo(stop)
  }
  const reach = (stop: number) => (active === stop ? '' : 'staged:pointer-events-none')

  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-deep-black pt-20 lg:pt-36 staged:lg:pt-0">
      {/* Wide screens: the heading stands in the gallery itself, above the project text, and leaves with it. */}
      <div className={`gutter ${headingClass}`}>
        <SectionHeading id="projects-title" title={site.works.title} copy={site.works.copy} />
      </div>

      <div ref={runway} className="mt-12 staged:mt-4 staged:h-[660svh] staged:lg:mt-0">
        <div
          ref={screen}
          className="px-(--edge) [--cover:min(80vw,40svh)] [--edge:max(6vw,calc(50vw-720px))] lg:[--cover:min(45vw,46rem,80svh)] staged:sticky staged:top-0 staged:h-svh staged:overflow-hidden staged:px-0"
        >
          <ol className="grid gap-16 pb-20 staged:block staged:p-0">
            {projects.map((project, i) => (
                <li
                  key={project.slug}
                  style={accentColor(getLayer(project.layer).color)}
                  onFocus={onFocus(i)}
                  className="grid items-center gap-6 sm:grid-cols-2 sm:gap-10 staged:contents"
                >
                  <div data-cover style={{ zIndex: STOPS - i }} className={`${frameClass} ${reach(i)}`}>
                    <span aria-hidden className={glowClass} />
                    <span aria-hidden className={`${threadClass} left-1/2`} />
                    {/* The title is the real link. This one is for the mouse. */}
                    <Link href={`/work/${project.slug}`} tabIndex={-1} aria-hidden className="block size-full">
                      <ViewTransition name={`cover-${project.slug}`} share="cover" default="none">
                        <span className="relative block size-full overflow-hidden">
                          <Image src={project.coverImage} alt="" fill sizes="(max-width: 1023px) 80vw, 44vw" className="object-cover" />
                        </span>
                      </ViewTransition>
                    </Link>
                    <span aria-hidden className={shadeClass} />
                  </div>
                  <div data-caption style={{ zIndex: STOPS + 1 }} className={`${captionClass} ${i > 0 ? 'staged:opacity-0' : ''} ${reach(i)}`}>
                    <h3 className={`${titleClass} tracking-[0.02em] text-balance`}>
                      <Link href={`/work/${project.slug}`} className="transition-colors duration-350 hover:text-(--accent)">
                        {project.title}
                        <svg aria-hidden viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.25" className="ml-2 inline size-4 text-(--accent) lg:hidden">
                          <path d="M5 15 15 5M6.5 5H15v8.5" />
                        </svg>
                      </Link>
                    </h3>
                    <p className="mt-2 text-stone-gray max-lg:text-sm">
                      {project.role}
                      {project.company && (
                        <>
                          <span className="lg:hidden">, {project.company}</span>
                          <span className="max-lg:hidden">
                            <br />
                            {project.company}, {project.period}
                          </span>
                        </>
                      )}
                      <span className={`block ${project.company ? 'lg:hidden' : ''}`}>{project.period}</span>
                    </p>
                    <p className="mt-4 max-w-md leading-relaxed max-lg:text-balance short:mt-3 short:text-[0.9375rem] lg:text-lg">{project.description}</p>
                    {/* Phones have room here, and no second column to look at */}
                    <ul className="mt-4 space-y-1 text-[0.9375rem] text-(--accent) short:mt-3 lg:hidden [@media(max-height:699px)]:hidden">
                      {project.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                    <p className="mt-4 text-sm leading-relaxed text-stone-gray max-lg:max-w-md max-lg:text-[0.8125rem] max-lg:text-balance short:mt-3 [@media(max-height:619px)]:hidden">{project.technologies.join(', ')}</p>
                  </div>
                </li>
            ))}

            <li
              style={accentColor('bone')}
              onFocus={onFocus(STOPS - 1)}
              className="grid items-center gap-6 sm:grid-cols-2 sm:gap-10 staged:contents"
            >
              <div data-cover aria-hidden style={{ zIndex: 0 }} className={`${frameClass} pointer-events-none`}>
                <span className={glowClass} />
                {layers.map((layer, k) => (
                  <span key={layer.id} style={{ ...accentColor(layer.color), left: `${25 + k * 25}%` }} className={threadClass} />
                ))}
                <span className="block size-full bg-[radial-gradient(90%_110%_at_50%_0%,var(--color-glacier-mist),var(--color-black-basalt)_75%)]" />
                <span className={shadeClass} />
              </div>
              <div data-caption style={{ zIndex: STOPS + 1 }} className={`${captionClass} staged:opacity-0 ${reach(STOPS - 1)}`}>
                <h3 className={`${titleClass} text-balance`}>{site.works.finale.title}</h3>
                <p className="mt-4 leading-relaxed lg:text-lg">{site.works.finale.copy}</p>
                <Link href={site.cta.href} className="button-primary mt-6">
                  {site.cta.label}
                </Link>
              </div>
            </li>
          </ol>

          {/* One tick per frame, in its layer's color */}
          <nav aria-label="Projects" className="absolute right-24 bottom-4 left-(--edge) sm:right-44 z-20 hidden staged:block lg:right-auto lg:bottom-10 lg:w-[25vw] lg:max-w-100">
            <ol className="flex gap-1.5">
              {[...projects.map((p) => ({ title: p.title, color: getLayer(p.layer).color })), { title: site.works.finale.title, color: 'bone' as const }].map(
                (stop, i) => (
                  <li key={stop.title} style={accentColor(stop.color)} className="flex-1">
                    <button
                      type="button"
                      aria-label={stop.title}
                      aria-current={active === i ? 'step' : undefined}
                      onClick={() => goTo(i)}
                      className="group flex h-11 w-full items-center"
                    >
                      <span className="block h-0.5 w-full bg-(--accent) opacity-30 transition-opacity duration-350 group-hover:opacity-100 group-aria-[current]:opacity-100" />
                    </button>
                  </li>
                ),
              )}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  )
}
