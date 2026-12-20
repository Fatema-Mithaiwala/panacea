'use client'

import { useEffect, useRef, useState } from 'react'
import { connectPlayer, sound } from './cues'
import type { Score } from './score'

const PREFERENCE = 'fatema:sound'

const savePreference = (on: boolean) => {
  try {
    localStorage.setItem(PREFERENCE, on ? 'on' : 'off')
  } catch {
    // Storage can be blocked. Sound still works for this visit.
  }
}

/** Sound is on unless the visitor turned it off, or asked their browser to save data. */
const prefersSound = () => {
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false
  try {
    return localStorage.getItem(PREFERENCE) !== 'off'
  } catch {
    return true
  }
}

/** Lives in the root layout, so music carries on from page to page. */
export function SoundToggle() {
  const [on, setOn] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const wanted = useRef(false)
  const context = useRef<AudioContext | null>(null)
  const score = useRef<Score | null>(null)

  const start = async () => {
    wanted.current = true
    sound.waiting = false
    setOn(true)
    // Safari only allows this inside the click itself, so it comes before the download.
    context.current ??= new AudioContext()
    void context.current.resume()
    try {
      const { createScore } = await import('./score')
      score.current ??= createScore(context.current)
    } catch {
      wanted.current = false
      setOn(false)
      return
    }
    if (!wanted.current) return
    connectPlayer(score.current.cue)
    if (!document.hidden) score.current.play()
  }

  const stop = () => {
    wanted.current = false
    setOn(false)
    connectPlayer(null)
    score.current?.pause()
  }

  useEffect(() => {
    const onVisibility = () => {
      if (!wanted.current) return
      if (document.hidden) score.current?.pause()
      else score.current?.play()
    }
    document.addEventListener('visibilitychange', onVisibility)

    // Browsers hold sound back until the first click, tap or key press, unless they know the visitor.
    const events = ['pointerup', 'keydown'] as const
    const forget = () => {
      sound.waiting = false
      events.forEach((name) => window.removeEventListener(name, onFirstUse))
    }
    const onFirstUse = (event: Event) => {
      if (button.current?.contains(event.target as Node)) return forget()
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return
      forget()
      if (!wanted.current) void start()
    }
    if (prefersSound()) {
      sound.waiting = true
      events.forEach((name) => window.addEventListener(name, onFirstUse))
      const audio = (context.current ??= new AudioContext())
      const onAllowed = () => {
        if (audio.state !== 'running') return
        audio.removeEventListener('statechange', onAllowed)
        if (!sound.waiting) return
        forget()
        void start()
      }
      audio.addEventListener('statechange', onAllowed)
      onAllowed()
    }

    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      forget()
      connectPlayer(null)
      score.current?.pause()
    }
  }, [])

  return (
    <button
      ref={button}
      type="button"
      data-sound-toggle
      aria-pressed={on}
      onClick={() => {
        savePreference(!on)
        if (on) stop()
        else void start()
      }}
      className="fixed right-[6vw] bottom-5 z-60 flex min-h-11 min-w-11 items-center justify-center gap-3 rounded-full border border-line-strong bg-black-basalt px-0 text-xs font-medium transition-colors hover:border-ice-blue hover:text-ice-blue sm:px-4"
    >
      {/* The three layer colors: level when silent, raised when playing */}
      <span aria-hidden className="flex h-3.5 items-center gap-0.75">
        {['h-2 bg-sand-touch', 'h-3.5 bg-ice-blue', 'h-2.5 bg-bone'].map((bar) => (
          <span
            key={bar}
            className={`w-0.5 origin-center transition-transform duration-350 ease-standard ${bar} ${on ? '' : 'scale-y-25'}`}
          />
        ))}
      </span>
      <span className="sr-only sm:not-sr-only">{on ? 'Sound on' : 'Sound off'}</span>
    </button>
  )
}
