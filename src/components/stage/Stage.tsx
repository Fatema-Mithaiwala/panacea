'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { followPointer } from '@/lib/pointer'
import { canRunScene } from '@/lib/canRunScene'
import { invalidateStage, stage } from './state'

const Scene = dynamic(() => import('./Scene'), { ssr: false })

/** The figure. Starts as a still image and becomes live 3D where the device can handle it. */
export function Stage() {
  const root = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // After the first paint, so the text is never held up by the 3D.
    const timer = setTimeout(() => setLive(canRunScene()), 0)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!live) return
    const inView = () => window.scrollY < window.innerHeight
    const unfollow = followPointer((x, y) => {
      if (!inView()) return
      stage.pointerX = x
      stage.pointerY = y
      invalidateStage()
    })
    const scroll = () => {
      const next = Math.min(1, window.scrollY / window.innerHeight)
      if (next === stage.scroll) return
      stage.scroll = next
      invalidateStage()
    }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      unfollow()
      window.removeEventListener('scroll', scroll)
    }
  }, [live])

  return (
    <div ref={root} aria-hidden className="absolute inset-0 overflow-hidden bg-deep-black upright:bg-[#070a0c]">
      <picture>
        <source media="(max-aspect-ratio: 9/10)" srcSet="/stage/portrait.webp" />
        {/* Art direction needs <picture>, which next/image does not do. Both files are already compressed. */}
        {/* On upright screens --k is the scale of the 3D figure in Scene.tsx, so the two line up as one fades into the other. */}
        <img
          data-stage-still
          src="/stage/landscape.webp"
          alt=""
          className="size-full object-cover [--k:clamp(10.77svh,(100svh-360px)/2.4,100vw/2.6)] upright:absolute upright:top-15 upright:left-1/2 upright:h-auto upright:w-[calc(var(--k)*3.111)] upright:max-w-none upright:-translate-x-1/2"
        />
      </picture>
      {live && (
        <div
          data-stage-live={ready || undefined}
          className="absolute inset-0 opacity-0 transition-opacity duration-700 data-stage-live:opacity-100"
        >
          <Scene
            onReady={() => setReady(true)}
            onLost={() => {
              setReady(false)
              setLive(false)
            }}
          />
        </div>
      )}
    </div>
  )
}
