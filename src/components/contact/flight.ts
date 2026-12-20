/* Geometry of the paper plane that carries a sent message. Units are those of the 640 x 290 drawing. */

type Point = [number, number]

const STEPS = 220
const TAU = Math.PI * 2
const LOOP = 72

/** Eases from 0 to 1 without a jump in curvature, so the path has no corners. */
const smooth = (from: number, to: number, t: number) => {
  const x = Math.min(1, Math.max(0, (t - from) / (to - from)))
  return x * x * x * (x * (6 * x - 15) + 10)
}

/** Where the plane's tail is at `t` from 0 to 1: a low glide, one loop, then a climb to rest. */
export function position(t: number): Point {
  const turn = TAU * smooth(0.1, 0.9, t)
  return [70 + 450 * t + LOOP * Math.sin(turn), 238 - 110 * t ** 3 - LOOP * (1 - Math.cos(turn))]
}

/** Which way it points, in degrees. 0 is right. */
export function heading(t: number) {
  const a = position(Math.max(0, t - 0.004))
  const b = position(Math.min(1, t + 0.004))
  return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI
}

/**
 * Thread `k` of three, from the start to the plane at `t`. The threads weave
 * around the flight path and meet at the plane's tail.
 */
export function trail(k: number, t: number, width: number) {
  const points: string[] = []
  const last = Math.round(STEPS * t)
  for (let i = 0; i <= last; i++) {
    const at = last ? (i / last) * t : 0
    const [x, y] = position(at)
    const angle = (heading(at) * Math.PI) / 180
    const offset = width * Math.sin(at * 13 + (k * TAU) / 3) * smooth(0, 0.16, t - at)
    points.push(`${(x - Math.sin(angle) * offset).toFixed(1)} ${(y + Math.cos(angle) * offset).toFixed(1)}`)
  }
  return `M${points.join('L')}`
}

/*
  The sheet of paper and the plane are the same faces, so one folds into the
  other. Each face has three shapes: flat, nose corners folded in, plane.
  The nose points right, at 0 0.
*/
const FACES: Record<'far' | 'near' | 'keel', [Point[], Point[], Point[]]> = {
  far: [
    [[0, 0], [0, -38], [-104, -38], [-104, 0]],
    [[0, 0], [-72, -30], [-104, -30], [-104, 0]],
    [[0, 0], [-36, -14], [-80, -31], [-56, -5]],
  ],
  near: [
    [[0, 0], [0, 38], [-104, 38], [-104, 0]],
    [[0, 0], [-72, 30], [-104, 30], [-104, 0]],
    [[0, 0], [-34, 9], [-76, 20], [-50, 2]],
  ],
  keel: [
    [[0, 0], [-40, 0], [-104, 0], [-104, 0]],
    [[0, 0], [-40, 0], [-104, 0], [-104, 0]],
    [[0, 0], [-56, -5], [-53, 17], [-50, 2]],
  ],
}

/** The outline of one face at `fold` from 0 (a flat sheet) to 2 (a plane). */
export function face(name: keyof typeof FACES, fold: number) {
  const stage = Math.min(1, Math.floor(fold))
  const part = fold - stage
  const from = FACES[name][stage]
  const to = FACES[name][stage + 1]
  return from.map(([x, y], i) => `${(x + (to[i][0] - x) * part).toFixed(1)},${(y + (to[i][1] - y) * part).toFixed(1)}`).join(' ')
}
