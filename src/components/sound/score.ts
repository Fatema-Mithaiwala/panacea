import type { Cue } from './cues'

/*
  The PANACEA score: original, and played live with the Web Audio API, so there
  is no audio file to download or license. Four slow chords in D minor, a low
  pulse, and a few bell notes that fall differently every time.
*/

const CHORD_SECONDS = 9

/** MIDI notes, lowest first. */
const CHORDS = [
  [38, 45, 53, 60, 64],
  [34, 46, 53, 57, 62],
  [41, 48, 57, 60, 67],
  [36, 48, 55, 62, 64],
]

const BELLS = [62, 65, 69, 72, 74, 76]

/** One note per founder. Together they are the open chord the intro resolves to. */
const FOUNDER_NOTES = [62, 69, 76]

const hertz = (note: number) => 440 * 2 ** ((note - 69) / 12)

export interface Score {
  play: () => void
  /** Fades out, then lets the audio hardware rest. */
  pause: () => void
  cue: (cue: Cue, index: number) => void
}

export function createScore(ctx: AudioContext): Score {
  const master = new GainNode(ctx, { gain: 0 })
  const limiter = new DynamicsCompressorNode(ctx, { threshold: -14, ratio: 6, attack: 0.01, release: 0.3 })
  master.connect(limiter).connect(ctx.destination)

  // A large, dark room: noise that dies away over four seconds.
  const room = new AudioBuffer({ length: ctx.sampleRate * 4, numberOfChannels: 2, sampleRate: ctx.sampleRate })
  for (let channel = 0; channel < 2; channel++) {
    const data = room.getChannelData(channel)
    let smooth = 0
    for (let i = 0; i < data.length; i++) {
      smooth += (Math.random() * 2 - 1 - smooth) * 0.35
      data[i] = smooth * (1 - i / data.length) ** 3
    }
  }
  const reverb = new ConvolverNode(ctx, { buffer: room })
  reverb.connect(new GainNode(ctx, { gain: 0.9 })).connect(master)

  const dry = new GainNode(ctx, { gain: 0.8 })
  dry.connect(master)
  dry.connect(reverb)

  /** A level that rises, then falls away, and the time it is silent again. */
  const envelope = (at: number, peak: number, attack: number, release: number) => {
    const node = new GainNode(ctx, { gain: 0 })
    node.gain.setValueAtTime(0, at)
    node.gain.linearRampToValueAtTime(peak, at + attack)
    node.gain.setTargetAtTime(0, at + attack, release / 4)
    return { node, end: at + attack + release * 1.6 }
  }

  const tone = (type: OscillatorType, frequency: number, at: number, end: number, to: AudioNode, detune = 0) => {
    const osc = new OscillatorNode(ctx, { type, frequency, detune })
    osc.connect(to)
    osc.start(at)
    osc.stop(end)
    return osc
  }

  const bell = (note: number, at: number, peak: number, pan: number) => {
    const { node, end } = envelope(at, peak, 0.012, 3)
    tone('sine', hertz(note), at, end, node)
    const shine = envelope(at, peak * 0.3, 0.005, 0.9)
    tone('sine', hertz(note) * 3.01, at, shine.end, shine.node)
    const place = new StereoPannerNode(ctx, { pan })
    node.connect(place)
    shine.node.connect(place)
    place.connect(dry)
  }

  const boom = (at: number, peak: number) => {
    const { node, end } = envelope(at, peak, 0.015, 1.6)
    const osc = tone('sine', 82, at, end, node)
    osc.frequency.setValueAtTime(82, at)
    osc.frequency.exponentialRampToValueAtTime(40, at + 0.35)
    node.connect(dry)
  }

  const pad = (notes: number[], at: number, peak: number, attack: number, release: number) => {
    const { node, end } = envelope(at, peak, attack, release)
    const filter = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 260, Q: 0.6 })
    filter.frequency.setValueAtTime(260, at)
    filter.frequency.linearRampToValueAtTime(950, at + attack)
    filter.frequency.linearRampToValueAtTime(320, end)
    filter.connect(node).connect(dry)
    notes.forEach((note, i) => {
      const place = new StereoPannerNode(ctx, { pan: i === 0 ? 0 : (i % 2 ? -0.5 : 0.5) })
      place.connect(filter)
      tone('sawtooth', hertz(note), at, end, place, -6)
      tone('sawtooth', hertz(note), at, end, place, 7)
    })
    const root = envelope(at, peak * 1.6, attack, release)
    tone('sine', hertz(notes[0]), at, root.end, root.node)
    root.node.connect(dry)
  }

  let chord = 0
  let nextChord = 0

  const schedule = () => {
    // After a pause the clock may be past the next chord. Pick up from now.
    if (nextChord < ctx.currentTime) nextChord = ctx.currentTime + 0.05
    while (nextChord < ctx.currentTime + 2) {
      pad(CHORDS[chord % CHORDS.length], nextChord, 0.07, 3.6, 12)
      boom(nextChord + 0.1, 0.16)
      boom(nextChord + CHORD_SECONDS / 2, 0.09)
      for (let i = 0; i < 3; i++) {
        const at = nextChord + 1.2 + i * 2.4 + Math.random() * 1.1
        bell(BELLS[Math.floor(Math.random() * BELLS.length)], at, 0.035, Math.random() * 1.2 - 0.6)
      }
      chord++
      nextChord += CHORD_SECONDS
    }
  }

  let timer: ReturnType<typeof setInterval> | undefined
  let resting: ReturnType<typeof setTimeout> | undefined

  const fade = (level: number, seconds: number) => {
    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(master.gain.value, now)
    master.gain.linearRampToValueAtTime(level, now + seconds)
  }

  return {
    play() {
      clearTimeout(resting)
      clearInterval(timer)
      void ctx.resume()
      schedule()
      timer = setInterval(schedule, 500)
      fade(0.75, 2)
    },
    pause() {
      clearInterval(timer)
      fade(0, 0.6)
      clearTimeout(resting)
      resting = setTimeout(() => void ctx.suspend(), 700)
    },
    cue(cue, index) {
      const now = ctx.currentTime + 0.02
      const note = FOUNDER_NOTES[index % FOUNDER_NOTES.length]
      const pan = (index % 3) * 0.6 - 0.6
      if (cue === 'line') bell(note, now, 0.11, pan)
      if (cue === 'figure') pad([note - 24, note - 12, note], now, 0.06, 0.7, 2.4)
      if (cue === 'impact') {
        boom(now, 0.34)
        bell(note - 12, now, 0.07, pan)
      }
      if (cue === 'resolve') {
        boom(now, 0.4)
        pad([38, 50, ...FOUNDER_NOTES], now, 0.1, 0.5, 6)
        FOUNDER_NOTES.forEach((n, i) => bell(n, now + i * 0.09, 0.08, i * 0.6 - 0.6))
      }
    },
  }
}
