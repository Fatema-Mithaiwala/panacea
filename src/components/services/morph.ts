/*
  The link between scrolling and the sculpture, like stage/state.ts for the hero.
  Progress runs from 0 to 100 through the whole section.
*/
export const morph = { progress: 0, pointerX: 0, pointerY: 0 }

/** When each change happens. The text timeline in Services.tsx uses the same numbers. */
export const beats = {
  toTechnology: [20, 36],
  toClient: [49, 65],
  together: [77, 92],
} as const

/** Where a click on each step lands: the middle of its still moment. */
export const stops = [9, 42, 71, 100]

let redraw: (() => void) | null = null

export const connectMorph = (fn: (() => void) | null) => {
  redraw = fn
}

export const invalidateMorph = () => redraw?.()
