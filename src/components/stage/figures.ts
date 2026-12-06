import {
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  type Color,
  TubeGeometry,
  Vector3,
} from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/*
  One bust, built three ways. `section` describes the body as a stack of
  ellipses; each figure samples that same body with a different structure.
*/

const BOTTOM = -2.3
const TOP = 1.52

/** height, half width, half depth, depth offset */
const PROFILE = [
  [-2.3, 1.24, 0.56, -0.04],
  [-1.6, 1.32, 0.6, -0.04],
  [-1.18, 1.28, 0.55, -0.05],
  [-0.96, 1.1, 0.48, -0.06],
  [-0.78, 0.8, 0.42, -0.06],
  [-0.62, 0.5, 0.37, -0.05],
  [-0.42, 0.36, 0.34, -0.03],
  [-0.12, 0.33, 0.34, 0],
  [0.06, 0.37, 0.43, 0.06],
  [0.24, 0.45, 0.54, 0.08],
  [0.5, 0.53, 0.62, 0.06],
  [0.82, 0.57, 0.67, 0.02],
  [1.1, 0.53, 0.63, -0.01],
  [1.32, 0.39, 0.47, -0.02],
  [1.46, 0.2, 0.24, -0.02],
  [1.52, 0, 0, -0.02],
]

function section(y: number) {
  const last = PROFILE.length - 1
  let i = PROFILE.findIndex((row) => row[0] > y) - 1
  if (i < 0) i = y <= BOTTOM ? 0 : last - 1
  const t = Math.min(1, Math.max(0, (y - PROFILE[i][0]) / (PROFILE[i + 1][0] - PROFILE[i][0])))
  const at = (column: number) => {
    const p0 = PROFILE[Math.max(0, i - 1)][column]
    const p1 = PROFILE[i][column]
    const p2 = PROFILE[i + 1][column]
    const p3 = PROFILE[Math.min(last, i + 2)][column]
    return (
      0.5 *
      (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3)
    )
  }
  return { a: Math.max(0, at(1)), b: Math.max(0, at(2)), offset: at(3) }
}

const bump = (value: number, center: number, width: number) =>
  Math.exp(-(((value - center) / width) ** 2))

/** Nose, brow, eye sockets, lips and chin, as depth added to the front of the head. */
function face(x: number, y: number) {
  return (
    0.2 * bump(x, 0, 0.1) * bump(y, 0.44, 0.1) +
    0.1 * bump(x, 0, 0.07) * bump(y, 0.6, 0.12) +
    0.05 * bump(y, 0.8, 0.08) * bump(x, 0, 0.36) -
    0.1 * (bump(x, 0.2, 0.12) + bump(x, -0.2, 0.12)) * bump(y, 0.65, 0.09) +
    0.06 * bump(x, 0, 0.14) * bump(y, 0.24, 0.05) +
    0.07 * bump(x, 0, 0.16) * bump(y, 0.08, 0.07)
  )
}

/** A point on the body. Angle 0 faces forward. */
function surface(y: number, angle: number, scale = 1): [number, number, number] {
  const { a, b, offset } = section(y)
  const x = a * Math.sin(angle) * scale
  const front = Math.max(0, Math.cos(angle))
  return [x, y, offset + b * Math.cos(angle) * scale + face(x, y) * Math.sqrt(front)]
}

export interface Pose {
  pitch: number
  yaw: number
  roll: number
}

/** Turns the head on the neck and leaves the shoulders where they are. */
function applyPose(geometry: BufferGeometry, pose: Pose) {
  const position = geometry.getAttribute('position')
  const v = new Vector3()
  const X = new Vector3(1, 0, 0)
  const Y = new Vector3(0, 1, 0)
  const Z = new Vector3(0, 0, 1)
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i)
    const t = Math.min(1, Math.max(0, (v.y + 0.6) / 0.7))
    const weight = t * t * (3 - 2 * t)
    v.y += 0.35
    v.applyAxisAngle(Y, pose.yaw * weight)
    v.applyAxisAngle(X, pose.pitch * weight)
    v.applyAxisAngle(Z, pose.roll * weight)
    v.y -= 0.35
    position.setXYZ(i, v.x, v.y, v.z)
  }
  geometry.computeVertexNormals()
  return geometry
}

function build(positions: number[], indices: number[]) {
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3))
  geometry.setIndex(indices)
  return geometry
}

/** Adds a grid of points, joined into quads. */
function addGrid(
  positions: number[],
  indices: number[],
  rows: number,
  columns: number,
  point: (u: number, v: number) => [number, number, number],
) {
  const start = positions.length / 3
  for (let r = 0; r <= rows; r++) {
    for (let c = 0; c <= columns; c++) positions.push(...point(r / rows, c / columns))
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < columns; c++) {
      const i = start + r * (columns + 1) + c
      indices.push(i, i + 1, i + columns + 1, i + 1, i + columns + 2, i + columns + 1)
    }
  }
}

/** The solid body inside a figure. It stops light from passing straight through. */
export function createCore(pose: Pose, scale: number) {
  const positions: number[] = []
  const indices: number[] = []
  addGrid(positions, indices, 70, 48, (u, v) =>
    surface(BOTTOM + (TOP - BOTTOM) * u, v * Math.PI * 2, scale),
  )
  return applyPose(build(positions, indices), pose)
}

/**
 * Creative: ribbons that wind up the body and lift away from it.
 * With `colors`, the ribbons take turns through them.
 */
export function createRibbons(pose: Pose, colors?: Color[]) {
  const positions: number[] = []
  const indices: number[] = []
  const count = colors ? 18 : 17
  const step = (Math.PI * 2) / count
  const tint: number[] = []
  for (let n = 0; n < count; n++) {
    const base = n * step
    const lift = 0.02 + (0.035 * ((n * 7) % 5)) / 4
    addGrid(positions, indices, 180, 7, (u, v) => {
      const y = BOTTOM + (TOP - BOTTOM) * u
      // Keep width and wave bounded relative to `step` so adjacent ribbons never intersect.
      const width = step * (0.56 + 0.12 * Math.sin(u * 5 + base * 2))
      const angle = base + u * 2.1 + 0.14 * Math.sin(u * 6 + base) + (v - 0.5) * width
      // One edge of each ribbon stands proud, so it catches light.
      return surface(y, angle, 1 + lift + v * 0.055)
    })
    if (colors) {
      const { r, g, b } = colors[n % colors.length]
      while (tint.length < positions.length) tint.push(r, g, b)
    }
  }
  const geometry = build(positions, indices)
  if (colors) geometry.setAttribute('color', new BufferAttribute(new Float32Array(tint), 3))
  return applyPose(geometry, pose)
}

/** Technology: level slabs, a few of them shifted like misaligned data. */
export function createStrata(pose: Pose) {
  const positions: number[] = []
  const indices: number[] = []
  const count = 48
  const pitch = (TOP - BOTTOM) / count
  for (let n = 0; n < count; n++) {
    const low = BOTTOM + n * pitch
    const high = low + pitch * 0.66
    const middle = (low + high) / 2
    const shift = n % 11 === 7 ? 0.13 : n % 13 === 5 ? -0.1 : 0
    const at = (y: number, angle: number, scale: number): [number, number, number] => {
      const [x, , z] = surface(middle, angle, scale)
      return [x + shift, y, z]
    }
    addGrid(positions, indices, 1, 96, (u, v) => at(low + (high - low) * u, v * Math.PI * 2, 1))
    addGrid(positions, indices, 1, 96, (u, v) => at(high, v * Math.PI * 2, 1 - u))
    addGrid(positions, indices, 1, 96, (u, v) => at(low, v * Math.PI * 2, u))
  }
  return applyPose(build(positions, indices), pose)
}

/** Client relations: outlines of the body nested inside each other, like ripples meeting. */
export function createArcs(pose: Pose) {
  const loops: BufferGeometry[] = []
  const levels = 19
  for (let n = 0; n < levels; n++) {
    const z = -0.6 + (n / (levels - 1)) * 1.27
    const halfWidth = (y: number) => {
      const { a, b, offset } = section(y)
      const inside = b > 0 ? 1 - ((z - offset) / b) ** 2 : 0
      return inside > 0 ? a * Math.sqrt(inside) : 0
    }

    // At some depths the body is in two parts, the head and the chest.
    const runs: [number, number][] = []
    let start: number | null = null
    for (let i = 0; i <= 400; i++) {
      const y = BOTTOM + ((TOP - BOTTOM) * i) / 400
      const solid = i < 400 && halfWidth(y) > 0
      if (solid && start === null) start = y
      if (!solid && start !== null) {
        if (y - start > 0.12) runs.push([start, y])
        start = null
      }
    }

    for (const [from, to] of runs) {
      const points: Vector3[] = []
      const steps = 46
      const tilt = n % 2 ? 0.1 : -0.1
      const add = (i: number, side: number) => {
        const y = from + (to - from) * (0.5 - 0.5 * Math.cos((Math.PI * i) / steps))
        const x = side * halfWidth(y)
        points.push(new Vector3(x, y, z + x * tilt))
      }
      for (let i = 0; i <= steps; i++) add(i, 1)
      for (let i = steps - 1; i > 0; i--) add(i, -1)
      const curve = new CatmullRomCurve3(points, true, 'centripetal')
      loops.push(new TubeGeometry(curve, 180, 0.024, 12, true))
    }
  }
  const merged = mergeGeometries(loops)
  loops.forEach((loop) => loop.dispose())
  return applyPose(merged, pose)
}
