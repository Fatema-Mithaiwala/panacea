'use client'

import { REPLAY_INTRO } from './shared'

export function ReplayIntro() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(REPLAY_INTRO))}
      className="min-h-11 text-stone-gray underline underline-offset-4 hover:text-ice-blue motion-reduce:hidden"
    >
      Replay intro
    </button>
  )
}
