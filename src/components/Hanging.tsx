'use client'

import gsap from 'gsap'
import { type ReactNode, type Ref, useEffect, useImperativeHandle, useRef } from 'react'
import { Pendulum, type PendulumConfig } from '@/lib/pendulum'

export interface HangingHandle {
  /** Adds swing, in degrees per second. */
  kick: (degreesPerSecond: number) => void
}

interface Props {
  ref?: Ref<HangingHandle>
  config: PendulumConfig
  /** A CSS length for the line above the card. */
  lineLength: string
  /** Follow the pointer with a slight tilt. */
  interactive?: boolean
  children: ReactNode
}

/** Hangs its children from a line that swings like a lanyard. Runs only while something moves. */
export function Hanging({ ref, config, lineLength, interactive = false, children }: Props) {
  const arm = useRef<HTMLDivElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const kick = useRef<(v: number) => void>(() => {})

  useImperativeHandle(ref, () => ({ kick: (v) => kick.current(v) }), [])

  useEffect(() => {
    const armNode = arm.current!
    const cardNode = card.current!
    const mm = gsap.matchMedia()

    mm.add(
      { motion: '(prefers-reduced-motion: no-preference)', mouse: '(hover: hover) and (pointer: fine)' },
      (context) => {
        const { motion, mouse } = context.conditions as { motion: boolean; mouse: boolean }
        if (!motion) return

        const body = new Pendulum(config, mouse ? 8 : 4)
        let running = false
        let visible = false

        const tick = (_time: number, delta: number) => {
          const moving = body.advance(delta / 1000)
          armNode.style.transform = `rotate(${body.angle.toFixed(3)}deg)`
          cardNode.style.transform = `rotate(${body.cardAngle.toFixed(3)}deg) rotateX(${body.tiltX.toFixed(2)}deg) rotateY(${body.tiltY.toFixed(2)}deg)`
          if (!moving) stop()
        }
        const start = () => {
          if (running || !visible) return
          running = true
          gsap.ticker.add(tick)
        }
        const stop = () => {
          running = false
          gsap.ticker.remove(tick)
        }

        kick.current = (v) => {
          body.kick(mouse ? v : v * 0.5)
          start()
        }

        const observer = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting
          if (visible) start()
          else stop()
        })
        observer.observe(cardNode)

        let lastX: number | null = null
        const move = (event: PointerEvent) => {
          const box = cardNode.getBoundingClientRect()
          const x = (event.clientX - box.left) / box.width - 0.5
          const y = (event.clientY - box.top) / box.height - 0.5
          body.targetTiltY = Math.max(-6, Math.min(6, x * 12))
          body.targetTiltX = Math.max(-5, Math.min(5, y * -10))
          if (lastX !== null) body.kick((event.clientX - lastX) * 0.22)
          lastX = event.clientX
          start()
        }
        const leave = () => {
          lastX = null
          body.targetTiltX = body.targetTiltY = 0
          start()
        }
        if (interactive && mouse) {
          cardNode.addEventListener('pointermove', move)
          cardNode.addEventListener('pointerleave', leave)
        }

        return () => {
          stop()
          observer.disconnect()
          kick.current = () => {}
          cardNode.removeEventListener('pointermove', move)
          cardNode.removeEventListener('pointerleave', leave)
          armNode.style.transform = cardNode.style.transform = ''
        }
      },
    )
    return () => mm.revert()
  }, [config, interactive])

  return (
    <div ref={arm} className="flex origin-top flex-col items-center perspective-distant">
      <span aria-hidden className="w-0.5 bg-(--founder)" style={{ height: lineLength }} />
      <span aria-hidden className="relative z-10 -mb-3 h-6 w-2.5 rounded-full border-2 border-steel-blue bg-black-basalt" />
      <div ref={card} className="w-full origin-top">
        {children}
      </div>
    </div>
  )
}
