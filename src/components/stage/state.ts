/*
  The link between the page and the 3D scene. The intro timeline and the pointer
  write to `stage`, the scene reads it when it draws. No React state, so nothing
  re-renders while things move.
*/

export interface StageState {
  /** Camera position while it passes the figures, -1 (first) to 1 (last). */
  pan: number
  /** 0 is the intro close-up, 1 is the hero composition. */
  settle: number
  /** Overall cold light from behind. */
  key: number
  /** Each founder's own light. */
  light1: number
  light2: number
  light3: number
  pointerX: number
  pointerY: number
  /** How far the hero has scrolled away, 0 to 1. */
  scroll: number
}

export const heroFrame: StageState = {
  pan: 0,
  settle: 1,
  key: 1,
  light1: 1,
  light2: 1,
  light3: 1,
  pointerX: 0,
  pointerY: 0,
  scroll: 0,
}

export const introFrame: Partial<StageState> = {
  pan: -1.15,
  settle: 0,
  key: 0,
  light1: 0,
  light2: 0,
  light3: 0,
}

export const stage: StageState = { ...heroFrame }

let redraw: (() => void) | null = null

export const connectScene = (fn: (() => void) | null) => {
  redraw = fn
}

/** Asks for one more frame. The scene is idle until something calls this. */
export const invalidateStage = () => redraw?.()
