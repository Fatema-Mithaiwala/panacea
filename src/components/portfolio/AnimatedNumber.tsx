'use client'

import { animate } from 'motion/react'
import { useEffect, useRef } from 'react'
import type { CountedNumber } from '@/data/resume'

/** Counts up once it is on screen. */
export function AnimatedNumber({ stat, active }: { stat: CountedNumber; active: boolean }) {
  const number = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!active || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const element = number.current
    if (!element) return
    const count = animate(0, stat.value, {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (value) => {
        element.textContent = value.toFixed(stat.decimals ?? 0)
      },
    })
    return () => count.complete()
  }, [active, stat])

  return (
    <>
      <span ref={number}>{stat.value.toFixed(stat.decimals ?? 0)}</span>
      {stat.suffix}
    </>
  )
}
