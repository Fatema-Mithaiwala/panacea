'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { invalidateStage, stage } from './state'

const Scene = dynamic(() => import('./Scene'), { ssr: false })

function canRunScene() {
  const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if (device.connection?.saveData) return false
  if ((device.deviceMemory ?? 8) < 4 || device.hardwareConcurrency < 4) return false
  const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return gl !== null
}

/** The three figures. Starts as a still image and becomes live 3D where the device can handle it. */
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
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !inView()) return
      stage.pointerX = (event.clientX / window.innerWidth) * 2 - 1
      stage.pointerY = (event.clientY / window.innerHeight) * 2 - 1
      invalidateStage()
    }
    const scroll = () => {
      const next = Math.min(1, window.scrollY / window.innerHeight)
      if (next === stage.scroll) return
      stage.scroll = next
      invalidateStage()
    }
    scroll()
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', scroll)
    }
  }, [live])

  return (
    <div ref={root} aria-hidden className="absolute inset-0 bg-deep-black">
      <picture>
        <source media="(max-aspect-ratio: 9/10)" srcSet="/stage/portrait.webp" />
        {/* Art direction needs <picture>, which next/image does not do. Both files are already compressed. */}
        <img data-stage-still src="/stage/landscape.webp" alt="" className="size-full object-cover" />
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
