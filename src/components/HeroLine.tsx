'use client'

import gsap from 'gsap'
import { invalidateStage, stage } from '@/components/stage/state'
import { site } from '@/data/site'

const light = (light1: number, light2: number, light3: number) => () => {
  if (document.documentElement.dataset.intro === 'play') return
  gsap.to(stage, { light1, light2, light3, duration: 0.7, ease: 'power2.out', overwrite: 'auto', onUpdate: invalidateStage })
}

const phrase = 'cursor-default whitespace-nowrap underline decoration-1 underline-offset-[0.28em] transition-colors duration-350'

/** The introduction in one sentence. Pointing at either half puts the figure in that light. */
export function HeroLine() {
  const { lead, action, seen, joint, unseen } = site.hero.line
  const rest = light(1, 1, 1)
  return (
    <p data-hero-reveal className="mt-4 max-w-2xl font-display text-[clamp(1.125rem,5.2vw,1.75rem)] leading-[1.4] font-light lg:mt-9 lg:text-[2rem]">
      <span className="block">{lead} </span>
      {action}{' '}
      <span onPointerEnter={light(1.9, 0, 0.1)} onPointerLeave={rest} className={`${phrase} decoration-sand-touch/60 hover:text-sand-touch`}>
        {seen}
      </span>{' '}
      {joint}{' '}
      <span onPointerEnter={light(0, 2.2, 0)} onPointerLeave={rest} className={`${phrase} decoration-ice-blue/60 hover:text-ice-blue`}>
        {unseen}
      </span>
    </p>
  )
}
