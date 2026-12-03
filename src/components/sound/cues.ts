/*
  Sound effects the page can ask for. Nothing happens until a visitor turns sound
  on, which is also when the player itself is downloaded.
*/
export type Cue = 'line' | 'figure' | 'impact' | 'resolve'

type Player = (cue: Cue, index: number) => void

let player: Player | null = null

export const connectPlayer = (next: Player | null) => {
  player = next
}

export const playCue = (cue: Cue, index = 0) => player?.(cue, index)
