import type { Cue } from './cues'

/*
  The PANACEA score: real CC0 recordings (felt piano, lyre pluck, organic air
  sweep, muted impact, and ambient resolve) played through Web Audio so they
  load only after sound is enabled and blend without synthetic artifacts.
*/

const TRACKS = {
  ambient: '/audio/ambient.mp3',
  line: '/audio/line.mp3',
  figure: '/audio/figure.mp3',
  impact: '/audio/impact.mp3',
  resolve: '/audio/resolve.mp3',
} as const

type TrackName = keyof typeof TRACKS

const LINE_RATIOS = [1, 1.1892, 1.4983]
const FIGURE_RATIOS = [0.94, 1, 1.06]
const IMPACT_RATIOS = [0.95, 1, 1.05]

export interface Score {
  play: () => void
  /** Fades out, then lets the audio hardware rest. */
  pause: () => void
  cue: (cue: Cue, index: number) => void
}

export function createScore(ctx: AudioContext): Score {
  const master = new GainNode(ctx, { gain: 0 })
  const limiter = new DynamicsCompressorNode(ctx, { threshold: -14, ratio: 3, attack: 0.02, release: 0.3 })
  master.connect(limiter).connect(ctx.destination)

  const musicBus = new GainNode(ctx, { gain: 0.48 })
  const sfxBus = new GainNode(ctx, { gain: 0.9 })
  musicBus.connect(master)
  sfxBus.connect(master)

  const buffers = new Map<TrackName, AudioBuffer>()
  let active = false
  let musicSource: AudioBufferSourceNode | null = null
  let musicStartedAt = 0
  let musicOffset = 0
  let resting: ReturnType<typeof setTimeout> | undefined

  const load = async (name: TrackName) => {
    try {
      const res = await fetch(TRACKS[name])
      if (!res.ok) return
      const data = await res.arrayBuffer()
      const decoded = await ctx.decodeAudioData(data)
      buffers.set(name, decoded)
      if (name === 'ambient' && active && !musicSource) startMusic()
    } catch {
      // Ignore network or decode failure so silent fallback keeps working.
    }
  }

  const startMusic = () => {
    const buffer = buffers.get('ambient')
    if (!buffer || musicSource) return
    const source = new AudioBufferSourceNode(ctx, { buffer, loop: true })
    source.connect(musicBus)
    const offset = musicOffset % buffer.duration
    source.start(ctx.currentTime + 0.02, offset)
    musicStartedAt = ctx.currentTime + 0.02
    musicSource = source
  }

  const stopMusic = () => {
    const buffer = buffers.get('ambient')
    if (musicSource && buffer) {
      musicOffset = (musicOffset + Math.max(0, ctx.currentTime - musicStartedAt)) % buffer.duration
      try {
        musicSource.stop()
      } catch {
        // Source may already be stopped.
      }
      musicSource.disconnect()
    }
    musicSource = null
  }

  const fade = (level: number, seconds: number) => {
    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(master.gain.value, now)
    master.gain.linearRampToValueAtTime(level, now + seconds)
  }

  const playSample = (
    name: TrackName,
    options: {
      gain: number
      pan?: number
      rate?: number
      lowpass?: number
      fadeIn?: number
      fadeOutAfter?: number
      fadeOutDuration?: number
    },
  ) => {
    const buffer = buffers.get(name)
    if (!buffer || !active) return
    const now = ctx.currentTime + 0.02
    const source = new AudioBufferSourceNode(ctx, { buffer, playbackRate: options.rate ?? 1 })
    const envelope = new GainNode(ctx, { gain: options.fadeIn ? 0 : options.gain })
    if (options.fadeIn) {
      envelope.gain.setValueAtTime(0, now)
      envelope.gain.linearRampToValueAtTime(options.gain, now + options.fadeIn)
    }
    if (options.fadeOutAfter !== undefined && options.fadeOutDuration !== undefined) {
      const outAt = now + options.fadeOutAfter
      envelope.gain.setValueAtTime(options.gain, outAt)
      envelope.gain.linearRampToValueAtTime(0, outAt + options.fadeOutDuration)
    }

    const panner = new StereoPannerNode(ctx, { pan: options.pan ?? 0 })
    if (options.lowpass) {
      const filter = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: options.lowpass, Q: 0.6 })
      source.connect(filter).connect(envelope)
    } else {
      source.connect(envelope)
    }
    envelope.connect(panner).connect(sfxBus)
    source.start(now)
  }

  // Begin fetching all CC0 audio assets once sound is enabled.
  void (Object.keys(TRACKS) as TrackName[]).map(load)

  return {
    play() {
      active = true
      clearTimeout(resting)
      void ctx.resume()
      startMusic()
      fade(0.85, 1.8)
    },
    pause() {
      active = false
      fade(0, 0.55)
      clearTimeout(resting)
      resting = setTimeout(() => {
        stopMusic()
        void ctx.suspend()
      }, 600)
    },
    cue(cue, index) {
      const pan = (index % 3) * 0.35 - 0.35
      if (cue === 'line') {
        playSample('line', {
          gain: 0.24,
          pan,
          rate: LINE_RATIOS[index % LINE_RATIOS.length],
        })
      }
      if (cue === 'figure') {
        playSample('figure', {
          gain: 0.16,
          pan,
          rate: FIGURE_RATIOS[index % FIGURE_RATIOS.length],
          lowpass: 1400,
          fadeIn: 0.25,
          fadeOutAfter: 1.4,
          fadeOutDuration: 1.2,
        })
      }
      if (cue === 'impact') {
        playSample('impact', {
          gain: 0.34,
          pan: pan * 0.7,
          rate: IMPACT_RATIOS[index % IMPACT_RATIOS.length],
        })
      }
      if (cue === 'resolve') {
        playSample('resolve', {
          gain: 0.4,
          pan: 0,
          fadeIn: 0.35,
          fadeOutAfter: 3.8,
          fadeOutDuration: 2.2,
        })
      }
    },
  }
}
