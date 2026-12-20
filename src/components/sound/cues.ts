/*
  Sound effects the page can ask for. Nothing happens until sound is playing,
  which is also when the player itself is downloaded.
*/
export type Cue = 'line' | 'figure' | 'impact' | 'resolve'

/** True while the browser holds the music back until the visitor's first click, tap or key press. */
export const sound = { waiting: false }

type Player = (cue: Cue, index: number) => void

let player: Player | null = null

export const connectPlayer = (next: Player | null) => {
  player = next
}

export const playCue = (cue: Cue, index = 0) => player?.(cue, index)
