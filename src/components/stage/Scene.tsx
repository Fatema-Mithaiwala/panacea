'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import {
  DoubleSide,
  type BufferGeometry,
  type DirectionalLight,
  type Group,
  type HemisphereLight,
  MathUtils,
  type PerspectiveCamera,
  type PointLight,
} from 'three'
import { createArcs, createCore, createRibbons, createStrata, type Pose } from './figures'
import { connectScene, stage } from './state'

const BACKGROUND = '#070a0c'

interface Figure {
  create: (pose: Pose) => BufferGeometry
  pose: Pose
  core: number
  turn: number
  /** The material, a darker relative of the light. */
  surface: string
  /** Light color: the founder's token from design.md. */
  color: string
  light: [number, number, number]
}

const figures: Figure[] = [
  {
    create: createRibbons,
    pose: { pitch: -0.2, yaw: 0.3, roll: 0.1 },
    core: 0.93,
    turn: 0.3,
    surface: '#b89f74',
    color: '#d4c4a8',
    light: [0.5, 1.3, 2.4],
  },
  {
    create: createStrata,
    pose: { pitch: 0.03, yaw: 0, roll: 0 },
    core: 0.86,
    turn: 0,
    surface: '#7da3bd',
    color: '#9cc9e6',
    light: [-1.1, 1.4, 2.2],
  },
  {
    create: createArcs,
    pose: { pitch: 0.02, yaw: -0.4, roll: -0.05 },
    core: 0.88,
    turn: -0.35,
    surface: '#b4babc',
    color: '#e8f3f6',
    light: [-1.2, 1.2, 2.1],
  },
]

const { lerp, smoothstep } = MathUtils

function Figures({ onReady }: { onReady: () => void }) {
  const { camera, size, invalidate } = useThree()
  const root = useRef<Group>(null)
  const groups = useRef<(Group | null)[]>([])
  const lights = useRef<(PointLight | null)[]>([])
  const rim = useRef<DirectionalLight>(null)
  const sky = useRef<HemisphereLight>(null)
  const drift = useRef({ x: 0, y: 0 })
  const ready = useRef(false)

  const geometry = useMemo(
    () => figures.map((f) => ({ shell: f.create(f.pose), core: createCore(f.pose, f.core) })),
    [],
  )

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
      geometry.forEach((g) => {
        g.shell.dispose()
        g.core.dispose()
      })
    }
  }, [geometry, invalidate])

  useFrame(() => {
    const cam = camera as PerspectiveCamera
    const aspect = size.width / size.height
    const s = smoothstep(stage.settle, 0, 1)

    // The pointer is eased here. Keep drawing only until it has caught up.
    const dx = stage.pointerX - drift.current.x
    const dy = stage.pointerY - drift.current.y
    drift.current.x += dx * 0.06
    drift.current.y += dy * 0.06
    if (Math.abs(dx) + Math.abs(dy) > 0.002) invalidate()

    const halfHeight = Math.tan(MathUtils.degToRad(cam.fov / 2)) * 13
    const halfWidth = halfHeight * aspect
    const portrait = aspect < 0.9

    // The group stays centered for the badges, then moves aside for the hero text.
    const aside = smoothstep(stage.settle, 0.6, 1)
    const spacing = lerp(3, portrait ? 1.55 : 1.95, s)
    const scale = portrait ? Math.min(1, (halfWidth * 2.1) / 5.4) : Math.min(1.22, (halfWidth * 1.22) / 6.2)
    const group = root.current!
    group.scale.setScalar(lerp(1, scale, s))
    group.position.set(
      portrait ? 0 : halfWidth * 0.46 * aside,
      lerp(-0.2, portrait ? Math.min(halfHeight * 0.5, halfHeight * 0.8 - 1.7 * scale) : -0.6, aside),
      0,
    )
    groups.current.forEach((figure, i) => {
      figure!.position.set((i - 1) * spacing, i === 1 ? lerp(0, 0.18, s) : 0, i === 1 ? lerp(0, -0.9, s) : 0)
    })

    const closeUp = portrait ? 9.5 : 7.4
    cam.position.set(
      lerp(stage.pan * 3, 0, s) + drift.current.x * 0.45,
      lerp(0.25, 0, s) - drift.current.y * 0.22 - stage.scroll * 0.9,
      lerp(closeUp, 13, s),
    )
    cam.lookAt(lerp(stage.pan * 2.7, 0, s), lerp(0.2, 0, s) - stage.scroll * 1.3, 0)

    // Scaling the group moves the lights too, so their strength follows the distance.
    const reach = group.scale.x ** 2 * lerp(1, 1.35, aside)
    rim.current!.intensity = stage.key * 3.2
    sky.current!.intensity = stage.key * 0.5
    lights.current[0]!.intensity = stage.light1 * 42 * reach
    lights.current[1]!.intensity = stage.light2 * 42 * reach
    lights.current[2]!.intensity = stage.light3 * 34 * reach

    if (!ready.current) {
      ready.current = true
      requestAnimationFrame(onReady)
    }
  })

  return (
    <>
      <hemisphereLight ref={sky} args={['#9cc9e6', '#050708', 0]} />
      <directionalLight ref={rim} color="#d5eaf4" position={[2.5, 5, -6]} intensity={0} />
      <group ref={root}>
        {figures.map((figure, i) => (
          <group
            key={figure.color}
            ref={(node) => {
              groups.current[i] = node
            }}
          >
            <group rotation-y={figure.turn}>
              <mesh geometry={geometry[i].shell}>
                <meshStandardMaterial color={figure.surface} roughness={0.42} metalness={0.25} side={DoubleSide} />
              </mesh>
              <mesh geometry={geometry[i].core}>
                <meshStandardMaterial color="#12181c" roughness={0.9} side={DoubleSide} />
              </mesh>
            </group>
            <pointLight
              ref={(node) => {
                lights.current[i] = node
              }}
              color={figure.color}
              position={figure.light}
              distance={4.6}
              intensity={0}
            />
          </group>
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
      <fog attach="fog" args={[BACKGROUND, 9, 18]} />
      <Figures onReady={onReady} />
    </Canvas>
  )
}
