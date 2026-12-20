import { Magnetic } from '@/components/portfolio/Magnetic'
import { site } from '@/data/site'
import { HeroLine } from './HeroLine'
import { Stage } from './stage/Stage'

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden" aria-labelledby="hero-title">
      <Stage />
      {/* Keeps the text readable and sinks the figure into fog */}
      <div aria-hidden data-hero-scrim className="absolute inset-0 bg-linear-to-t from-black-basalt from-[17rem] via-black-basalt/55 via-[21rem] to-transparent to-[26rem] lg:from-0% lg:via-black-basalt/10 lg:via-30% lg:to-70%" />
      <div aria-hidden data-hero-scrim className="absolute inset-0 hidden bg-linear-to-r from-deep-black/90 via-black-basalt/45 via-40% to-transparent to-60% lg:block" />

      <div className="gutter relative pt-[38svh] pb-20 lg:pt-32 lg:pb-28">
        <h1
          id="hero-title"
          className="-ml-[0.1em] font-display text-[min(11.2vw,max(2.6rem,6.4vw),7rem)] sm:max-lg:text-[9vw] leading-[1.06] font-light tracking-[0.06em] uppercase"
        >
          {site.fullName.split(' ').map((word) => (
            <span key={word} className="block overflow-hidden pl-[0.05em]">
              <span data-hero-name className="block">
                {word}{' '}
              </span>
            </span>
          ))}
        </h1>
        <HeroLine />
        <div data-hero-reveal className="mt-6 flex flex-wrap gap-2 sm:gap-3 lg:mt-9">
          <Magnetic>
            <a href={site.resume.href} download className="button-primary">
              {site.resume.label}
            </a>
          </Magnetic>
          <Magnetic>
            <a href={site.hero.secondary.href} className="button-secondary">
              {site.hero.secondary.label}
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Scroll cue: the line that leads down to the badge */}
      <span aria-hidden data-scroll-cue className="absolute bottom-0 left-1/2 h-16 w-0.5 origin-top bg-ice-blue" />
    </section>
  )
}
