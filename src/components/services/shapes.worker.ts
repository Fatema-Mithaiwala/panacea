import { type BufferGeometry, Color, Mesh, Vector3 } from 'three'
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js'
import { createArcs, createCore, createRibbons, createStrata } from '../stage/figures'

/* Builds the sculpture's shapes and particles away from the page. Receives a particle count. */

export interface GeometryData {
  attributes: Record<string, Float32Array<ArrayBuffer>>
  index: Uint32Array<ArrayBuffer> | null
}

export interface SculptureData {
  shells: GeometryData[]
  core: GeometryData
  points: GeometryData
}

// The founder materials, woven together in the last figure.
const WOVEN = ['#b8955a', '#6ba3c8', '#c9d0d2'].map((c) => new Color(c))

// One pose for every figure, so each change happens on the same body.
const POSE = { pitch: -0.04, yaw: -0.12, roll: 0 }

const pack = (geometry: BufferGeometry): GeometryData => ({
  attributes: {
    position: new Float32Array(geometry.getAttribute('position').array),
    normal: new Float32Array(geometry.getAttribute('normal').array),
    ...(geometry.hasAttribute('color') && { color: new Float32Array(geometry.getAttribute('color').array) }),
  },
  index: geometry.index && new Uint32Array(geometry.index.array),
})

/** Even points on a surface, ordered by height and then angle, so they travel sideways rather than across. */
function scatter(geometry: BufferGeometry, count: number) {
  const sampler = new MeshSurfaceSampler(new Mesh(geometry)).build()
  const p = new Vector3()
  const n = new Vector3()
  const c = new Color()
  const rows: number[][] = []
  for (let i = 0; i < count; i++) {
    sampler.sample(p, n, c)
    rows.push([p.x, p.y, p.z, n.x, n.y, n.z, c.r, c.g, c.b])
  }
  rows.sort((a, b) => a[1] - b[1])
  const ring = Math.ceil(count / 70)
  const ordered: number[][] = []
  for (let i = 0; i < count; i += ring) {
    ordered.push(...rows.slice(i, i + ring).sort((a, b) => Math.atan2(a[0], a[2]) - Math.atan2(b[0], b[2])))
  }
  return {
    positions: new Float32Array(ordered.flatMap((r) => r.slice(0, 3))),
    normals: new Float32Array(ordered.flatMap((r) => r.slice(3, 6))),
    colors: new Float32Array(ordered.flatMap((r) => r.slice(6))),
  }
}

self.onmessage = (event: MessageEvent<number>) => {
  const count = event.data
  const shells = [createRibbons(POSE), createStrata(POSE), createArcs(POSE), createRibbons(POSE, WOVEN)]
  const [a, b, c, d] = shells.map((shell) => scatter(shell, count))
  const data: SculptureData = {
    shells: shells.map(pack),
    core: pack(createCore(POSE, 0.87)),
    points: {
      attributes: {
        position: a.positions,
        second: b.positions,
        third: c.positions,
        fourth: d.positions,
        normalA: a.normals,
        normalB: b.normals,
        normalC: c.normals,
        normalD: d.normals,
        tint: d.colors,
        seed: new Float32Array(count).map(() => Math.random()),
      },
      index: null,
    },
  }
  const buffers = [...data.shells, data.core, data.points].flatMap((g) => [
    ...Object.values(g.attributes).map((array) => array.buffer),
    ...(g.index ? [g.index.buffer] : []),
  ])
  self.postMessage(data, { transfer: buffers })
}
