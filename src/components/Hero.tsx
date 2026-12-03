import { site } from '@/data/site'
import { Stage } from './stage/Stage'

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col justify-end overflow-hidden" aria-labelledby="hero-title">
      <Stage />
      {/* Keeps the text readable and sinks the figures into fog */}
      <div aria-hidden data-hero-scrim className="absolute inset-0 bg-linear-to-t from-black-basalt from-50% via-black-basalt/60 via-62% to-transparent to-85% lg:from-0% lg:via-black-basalt/10 lg:via-30% lg:to-70%" />
      <div aria-hidden data-hero-scrim className="absolute inset-0 hidden bg-linear-to-r from-deep-black/90 via-black-basalt/45 via-40% to-transparent to-60% lg:block" />

      <div className="gutter relative pt-[44svh] pb-24 lg:pt-32 lg:pb-28">
        <p data-hero-reveal className="font-display text-xs font-medium tracking-[0.04em] text-sand-touch sm:tracking-[0.18em] uppercase">
          {site.brandStatement}
        </p>
        <h1
          id="hero-title"
          data-hero-reveal
          className="mt-5 -ml-[0.05em] font-display text-(length:--text-hero) leading-none font-light tracking-[0.14em]"
        >
          {site.name}
        </h1>
        <p data-hero-reveal className="mt-5 max-w-xl font-display text-xl leading-snug font-light tracking-[0.04em] whitespace-pre-line lg:text-3xl">
          {site.hero.statement}
        </p>
        <p data-hero-reveal className="mt-5 max-w-lg leading-relaxed text-bone/80 lg:text-lg">
          {site.hero.copy}
        </p>
        <div data-hero-reveal className="mt-8 flex flex-wrap gap-3">
          <a href={site.hero.primary.href} className="button-primary">
            {site.hero.primary.label}
          </a>
          <a href={site.hero.secondary.href} className="button-secondary">
            {site.hero.secondary.label}
          </a>
        </div>
      </div>

      {/* Scroll cue: the line that leads down to the cards */}
      <span aria-hidden data-scroll-cue className="absolute bottom-0 left-1/2 h-16 w-0.5 origin-top bg-ice-blue" />
    </section>
  )
}
