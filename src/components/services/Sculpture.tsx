'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import { BufferAttribute, BufferGeometry, Color, type Group, MathUtils, Mesh, type PointLight } from 'three'
import { beats, connectMorph, invalidateMorph, morph } from './morph'
import { createDissolveMaterial, createParticleMaterial } from './shaders'
import type { GeometryData, SculptureData } from './shapes.worker'

const LIGHTS = ['#d4c4a8', '#9cc9e6', '#e8f3f6', '#f7fafc'].map((c) => new Color(c))
// The fourth is unused: the last figure's particles have their own colors.
const PARTICLES = ['#d8b878', '#8fc4e6', '#e8f3f6', '#e8f3f6'].map((c) => new Color(c))
const { lerp, smoothstep } = MathUtils

const toGeometry = (data: GeometryData) => {
  const geometry = new BufferGeometry()
  for (const [name, array] of Object.entries(data.attributes)) {
    geometry.setAttribute(name, new BufferAttribute(array, name === 'seed' ? 1 : 3))
  }
  if (data.index) geometry.setIndex(new BufferAttribute(data.index, 1))
  return geometry
}

/** The heavy work happens in a worker, so it never holds up scrolling. */
function requestShapes(count: number, signal: AbortSignal) {
  return new Promise<SculptureData>((resolve, reject) => {
    const worker = new Worker(new URL('./shapes.worker.ts', import.meta.url), { type: 'module' })
    const finish = () => worker.terminate()
    signal.addEventListener('abort', finish, { once: true })
    worker.onmessage = (event: MessageEvent<SculptureData>) => {
      finish()
      resolve(event.data)
    }
    worker.onerror = (event) => {
      finish()
      reject(new Error(event.message))
    }
    worker.postMessage(count)
  })
}

function buildParts(data: SculptureData, pixelRatio: number) {
  return {
    shells: data.shells.map(toGeometry),
    core: toGeometry(data.core),
    points: toGeometry(data.points),
    materials: [
      createDissolveMaterial('#b89f74', '#ffd68a', { roughness: 0.42, metalness: 0.25 }),
      createDissolveMaterial('#7da3bd', '#9cd8ff', { roughness: 0.42, metalness: 0.25 }),
      createDissolveMaterial('#b4babc', '#e8f3f6', { roughness: 0.42, metalness: 0.25 }),
      createDissolveMaterial('#ffffff', '#e8f3f6', { roughness: 0.42, metalness: 0.25, vertexColors: true }),
    ],
    coreMaterial: createDissolveMaterial('#12181c', '#2e3a40', { roughness: 0.9, metalness: 0 }),
    particles: createParticleMaterial(pixelRatio),
  }
}

type Parts = ReturnType<typeof buildParts>

function disposeParts(parts: Parts) {
  for (const item of [...parts.shells, parts.core, parts.points, parts.particles, parts.coreMaterial.material]) item.dispose()
  parts.materials.forEach((m) => m.material.dispose())
}

/** Sets every material for one moment of the story. */
function drive(parts: Parts, p: number, shells: (Mesh | null)[], cloud: { visible: boolean }, light: PointLight) {
  const legs = [beats.toTechnology, beats.toClient, beats.together]
  // The change that is happening, or the nearest one while the figure is still.
  const leg = p < (legs[0][1] + legs[1][0]) / 2 ? 0 : p < (legs[1][1] + legs[2][0]) / 2 ? 1 : 2
  const [from, to] = legs[leg]
  const mix = MathUtils.clamp((p - from) / (to - from), 0, 1)

  // Each figure crumbles as its particles lift off, and the next sets as they land.
  parts.materials.forEach(({ uniforms }, i) => {
    uniforms.uDissolve.value = i === leg ? smoothstep(mix, 0, 0.44) : i === leg + 1 ? 1 - smoothstep(mix, 0.52, 0.9) : 1
    shells[i]!.visible = uniforms.uDissolve.value < 1
  })
  parts.coreMaterial.uniforms.uDissolve.value = smoothstep(mix, 0.05, 0.42) * (1 - smoothstep(mix, 0.55, 0.88))

  const u = parts.particles.uniforms
  u.uMix.value = mix
  u.uLeg.value = leg
  u.uFrom.value.copy(PARTICLES[leg])
  u.uTo.value.copy(PARTICLES[leg + 1])
  cloud.visible = mix > 0 && mix < 1

  light.color.lerpColors(LIGHTS[leg], LIGHTS[leg + 1], mix)
}

function Figure({ parts, onReady }: { parts: Parts; onReady: () => void }) {
  const { size, invalidate, gl, scene, camera } = useThree()
  const group = useRef<Group>(null)
  const light = useRef<PointLight>(null)
  const shells = useRef<(Mesh | null)[]>([])
  const cloud = useRef<{ visible: boolean }>(null)
  const drift = useRef({ x: 0, y: 0 })
  const prepared = useRef(false)
  const ready = useRef(false)

  useEffect(() => {
    connectMorph(invalidate)
    // Prepares every material in the background before the first picture is drawn.
    let gone = false
    void gl.compileAsync(scene, camera).then(() => {
      if (gone) return
      prepared.current = true
      invalidate()
    })
    return () => {
      gone = true
      connectMorph(null)
    }
  }, [invalidate, gl, scene, camera])

  useFrame(() => {
    const p = morph.progress
    group.current!.visible = prepared.current
    drive(parts, p, shells.current, cloud.current!, light.current!)

    const dx = morph.pointerX - drift.current.x
    const dy = morph.pointerY - drift.current.y
    drift.current.x += dx * 0.06
    drift.current.y += dy * 0.06
    if (Math.abs(dx) + Math.abs(dy) > 0.002) invalidate()

    // Below 1024px the text sits under the figure. Matches the lg layout in Services.tsx.
    const wide = size.width >= 1024
    const node = group.current!
    node.scale.setScalar(wide ? 1.2 : 0.8)
    node.position.y = wide ? -0.05 : 0.8
    node.rotation.set(drift.current.y * 0.06, lerp(0.42, -0.36, p / 100) + drift.current.x * 0.16, 0)

    if (prepared.current && !ready.current) {
      ready.current = true
      requestAnimationFrame(onReady)
    }
  })

  return (
    <>
      <hemisphereLight args={['#9cc9e6', '#050708', 0.5]} />
      <directionalLight color="#d5eaf4" position={[2.5, 5, -6]} intensity={3.2} />
      <pointLight ref={light} position={[-1.5, 1.7, 3]} intensity={52} distance={9} />
      <group ref={group}>
        {parts.shells.map((shell, i) => (
          <mesh
            key={shell.uuid}
            ref={(node) => {
              shells.current[i] = node
            }}
            geometry={shell}
            material={parts.materials[i].material}
          />
        ))}
        <mesh geometry={parts.core} material={parts.coreMaterial.material} />
        <points ref={cloud as never} geometry={parts.points} material={parts.particles} frustumCulled={false} />
      </group>
    </>
  )
}

export default function Sculpture({ onReady, onLost }: { onReady: () => void; onLost: () => void }) {
  const [parts, setParts] = useState<Parts | null>(null)

  useEffect(() => {
    const request = new AbortController()
    let built: Parts | null = null
    const small = window.innerWidth < 1024
    requestShapes(small ? 11000 : 30000, request.signal)
      .then((data) => {
        if (request.signal.aborted) return
        built = buildParts(data, Math.min(window.devicePixelRatio, 2))
        setParts(built)
      })
      // The still images are already showing. Keep them.
      .catch(() => {})
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      morph.pointerX = (event.clientX / window.innerWidth) * 2 - 1
      morph.pointerY = (event.clientY / window.innerHeight) * 2 - 1
      if (morph.progress > 0 && morph.progress < 100) invalidateMorph()
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      request.abort()
      window.removeEventListener('pointermove', move)
      if (built) disposeParts(built)
    }
  }, [])

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ fov: 30, near: 0.1, far: 30, position: [0, 0, 11] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onLost, { once: true })}
    >
      {parts && <Figure parts={parts} onReady={onReady} />}
    </Canvas>
  )
}
