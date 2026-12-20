'use client'

import '@/lib/threeConsole'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import {
  Color,
  type Fog,
  DoubleSide,
  type DirectionalLight,
  type Group,
  type HemisphereLight,
  MathUtils,
  type PerspectiveCamera,
  type PointLight,
} from 'three'
import { createCore, createRibbons } from './figures'
import { connectScene, stage } from './state'

const BACKGROUND = '#070a0c'
const POSE = { pitch: -0.05, yaw: -0.1, roll: 0.03 }

/** Darker relatives of the layer tokens in design.md, woven through one figure. */
const RIBBONS = ['#b8955a', '#6ba3c8', '#c9d0d2'].map((c) => new Color(c))

/** One light per layer: from the left, the right and above. */
const LIGHTS: { color: string; position: [number, number, number] }[] = [
  { color: '#d4c4a8', position: [-1.9, 1, 2.2] },
  { color: '#9cc9e6', position: [2.1, 0.5, 1.7] },
  { color: '#e8f3f6', position: [0.1, 2.2, 2.1] },
]

/** The still in Stage.tsx follows the same numbers. In portrait the figure fills the space between the header and the hero text, in CSS pixels. */
const HEADER = 60
const TEXT = 300

const { clamp, lerp, smoothstep } = MathUtils

function Person({ onReady }: { onReady: () => void }) {
  const { camera, size, invalidate } = useThree()
  const root = useRef<Group>(null)
  const body = useRef<Group>(null)
  const lights = useRef<(PointLight | null)[]>([])
  const rim = useRef<DirectionalLight>(null)
  const sky = useRef<HemisphereLight>(null)
  const fog = useRef<Fog>(null)
  const drift = useRef({ x: 0, y: 0 })
  const ready = useRef(false)

  const geometry = useMemo(() => ({ shell: createRibbons(POSE, RIBBONS), core: createCore(POSE, 0.93) }), [])

  const dust = useMemo(() => {
    // A fixed sequence, so every visit has the same composition.
    const random = (n: number) => {
      const s = Math.sin(n * 127.1) * 43758.5453
      return s - Math.floor(s)
    }
    const points = new Float32Array(170 * 3)
    for (let i = 0; i < 170; i++) {
      points[i * 3] = (random(i) - 0.5) * 15
      points[i * 3 + 1] = (random(i + 500) - 0.5) * 8
      points[i * 3 + 2] = (random(i + 900) - 0.5) * 9
    }
    return points
  }, [])

  useEffect(() => {
    connectScene(invalidate)
    invalidate()
    return () => {
      connectScene(null)
      geometry.shell.dispose()
      geometry.core.dispose()
    }
  }, [geometry, invalidate])

  useFrame(() => {
    const cam = camera as PerspectiveCamera
    const aspect = size.width / size.height
    const s = smoothstep(stage.settle, 0, 1)

    // The pointer is eased here. Keep drawing only until the figure has caught up.
    const dx = stage.pointerX - drift.current.x
    const dy = stage.pointerY - drift.current.y
    drift.current.x += dx * 0.06
    drift.current.y += dy * 0.06
    if (Math.abs(dx) + Math.abs(dy) > 0.002) invalidate()

    const halfHeight = Math.tan(MathUtils.degToRad(cam.fov / 2)) * 13
    const halfWidth = halfHeight * aspect
    const portrait = aspect < 0.9

    // The figure stays centered for the intro, then moves aside for the hero text.
    const aside = smoothstep(stage.settle, 0.6, 1)
    const unit = (halfHeight * 2) / size.height
    const room = (size.height - HEADER - TEXT) * unit
    const scale = portrait ? clamp(room / 2.4, 0.75, (halfWidth * 2) / 2.6) : Math.min(1.5, (halfWidth * 0.82) / 2.6)
    const group = root.current!
    group.scale.setScalar(lerp(1, scale, s))
    group.position.set(
      portrait ? 0 : halfWidth * 0.46 * aside,
      lerp(-0.35, portrait ? halfHeight - HEADER * unit - 2.05 * scale : -0.1, aside),
      0,
    )

    // In the hero it faces the text and looks towards the pointer.
    body.current!.rotation.set(
      drift.current.y * 0.12 * s,
      lerp(stage.pan * -0.75, portrait ? -0.2 : -0.38, s) + drift.current.x * 0.34 + stage.scroll * 0.5,
      0,
    )
    cam.position.set(0, -stage.scroll * 0.9, lerp(portrait ? 9.5 : 6.6, 13, s))
    cam.lookAt(0, lerp(0.15, 0, s) - stage.scroll * 1.3, 0)

    // Scaling the group moves the lights too, so their strength follows the distance.
    // On phones the figure stands clear of the fog and in stronger light, so it comes forward.
    const forward = portrait ? aside : 0
    fog.current!.near = lerp(9, 12.5, forward)
    const reach = group.scale.x ** 2 * lerp(1, 1.15, forward)
    rim.current!.intensity = stage.key * 3.2
    sky.current!.intensity = stage.key * 0.5
    lights.current[0]!.intensity = stage.light1 * 34 * reach
    lights.current[1]!.intensity = stage.light2 * 20 * reach
    lights.current[2]!.intensity = stage.light3 * 22 * reach

    if (!ready.current) {
      ready.current = true
      requestAnimationFrame(onReady)
    }
  })

  return (
    <>
      <fog ref={fog} attach="fog" args={[BACKGROUND, 9, 18]} />
      <hemisphereLight ref={sky} args={['#9cc9e6', '#050708', 0]} />
      <directionalLight ref={rim} color="#d5eaf4" position={[2.5, 5, -6]} intensity={0} />
      <group ref={root}>
        <group ref={body}>
          <mesh geometry={geometry.shell}>
            <meshStandardMaterial vertexColors roughness={0.42} metalness={0.25} side={DoubleSide} />
          </mesh>
          <mesh geometry={geometry.core}>
            <meshStandardMaterial color="#12181c" roughness={0.9} side={DoubleSide} />
          </mesh>
        </group>
        {LIGHTS.map((light, i) => (
          <pointLight
            key={light.color}
            ref={(node) => {
              lights.current[i] = node
            }}
            color={light.color}
            position={light.position}
            distance={7}
            intensity={0}
          />
        ))}
      </group>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[dust, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#9cc9e6" size={0.022} transparent opacity={0.5} depthWrite={false} />
      </points>
    </>
  )
}

export default function Scene({ onReady, onLost }: { onReady: () => void; onLost: () => void }) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.75]}
      camera={{ fov: 30, near: 0.1, far: 40, position: [0, 0, 13] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })
      }}
    >
      <color attach="background" args={[BACKGROUND]} />
      <Person onReady={onReady} />
    </Canvas>
  )
}
