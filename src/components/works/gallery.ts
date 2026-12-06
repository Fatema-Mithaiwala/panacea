import { projects } from '@/data/projects'

/* Where the covers hang. They stand in one straight row that runs back towards a vanishing point. */

/** The projects, then the empty frame. */
export const STOPS = projects.length + 1

/** Distance between covers, measured in focal lengths. */
const SPACING = 0.36

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v))
const smooth = (v: number, from: number, to: number) => {
  const t = clamp((v - from) / (to - from))
  return t * t * (3 - 2 * t)
}

export interface Room {
  width: number
  /** Middle of the front cover. */
  x: number
  y: number
  vanishX: number
  vanishY: number
  coverWidth: number
}

/** Below 1024px the text sits under the cover. Matches the lg layout in Works.tsx. */
export function measureRoom(width: number, height: number, coverWidth: number, gutter: number): Room {
  if (width < 1024) return { width, x: width / 2, y: height * 0.41, vanishX: width / 2, vanishY: height * 0.1, coverWidth }
  // The right edge of the cover lines up with the page margin.
  return { width, x: width - gutter - coverWidth / 2, y: height * 0.53, vanishX: width * 0.32, vanishY: height * 0.53, coverWidth }
}

/** Turns even scrolling into a walk that pauses in front of each cover. */
export function walk(position: number) {
  const step = Math.min(STOPS - 2, Math.floor(position))
  return step + smooth(position - step, 0.2, 0.8)
}

/** `away` is how many covers back this one is. Negative once the visitor has passed it. */
export function placeCover(room: Room, away: number, pointer: number) {
  if (away <= -1 || away > 4) return null
  if (away < 0) {
    // Slides off along its rail, so it never covers the next one with a ghost of itself.
    const exit = room.width - room.x + room.coverWidth * 0.75
    return { x: room.x - away * exit, y: room.y, scale: 1, light: 1, opacity: 1 }
  }
  const scale = 1 / (1 + away * SPACING)
  return {
    // The front cover stays put. The ones behind shift a little with the pointer.
    x: room.vanishX + (room.x - room.vanishX) * scale + pointer * 24 * (1 - scale),
    y: room.vanishY + (room.y - room.vanishY) * scale,
    scale,
    /** 1 in full light, falling away with distance. */
    light: (1 - away / 4) ** 2,
    opacity: 1 - smooth(away, 2.8, 3.9),
  }
}
