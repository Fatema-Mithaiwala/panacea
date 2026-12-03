import { founders } from '@/data/founders'

/** The three founder lines as CSS colors, in founder order. */
export const threadColors = founders.map((founder) => `var(--color-${founder.color})`)

type Point = [number, number]

/** A smooth curve through every point (Catmull-Rom, written as SVG Béziers). */
export function smoothPath(points: Point[]) {
  const n = (value: number) => value.toFixed(2)
  let d = `M${n(points[0][0])},${n(points[0][1])}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[Math.min(points.length - 1, i + 2)]
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)},${n(p1[1] + (p2[1] - p0[1]) / 6)} ${n(p2[0] - (p3[0] - p1[0]) / 6)},${n(p2[1] - (p3[1] - p1[1]) / 6)} ${n(p2[0])},${n(p2[1])}`
  }
  return d
}

/** Line `k` of three: far apart at the start, a tight braid by the end. Both axes run 0 to 100. */
export function braidPath(k: number, vertical = false) {
  const points: Point[] = []
  for (let i = 0; i <= 120; i++) {
    const t = i / 120
    const s = Math.min(1, Math.max(0, (t - 0.12) / 0.7))
    const together = s * s * (3 - 2 * s)
    const apart = (k - 1) * 40
    const braid = Math.sin(t * Math.PI * 2 * 7 + (k * Math.PI * 2) / 3) * (26 - 15 * t)
    const across = 50 + apart * (1 - together) + braid * together
    points.push(vertical ? [across, t * 100] : [t * 100, across])
  }
  return smoothPath(points)
}

// The left line crosses over, loops round the right side and leaves at the bottom.
const SIDE: Point[] = [
  [60, 0], [100, 62], [190, 128], [300, 186], [392, 226], [446, 184], [400, 126],
  [300, 150], [222, 218], [246, 290], [288, 342], [293, 384], [293, 420],
]

const MIDDLE: Point[] = [
  [300, 0], [300, 50], [268, 112], [282, 172], [318, 222], [332, 280], [302, 338], [300, 384], [300, 420],
]

/** Line `k` of the closing knot, in a 600 by 420 box. The right line mirrors the left one. */
export function knotPath(k: number) {
  if (k === 1) return smoothPath(MIDDLE)
  return smoothPath(k === 0 ? SIDE : SIDE.map(([x, y]) => [600 - x, y]))
}
