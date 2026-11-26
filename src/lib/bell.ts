let audioCtx: AudioContext | null = null

const PARTIALS = [
  { freq: 880, peak: 0.08, duration: 1.6 },
  { freq: 1320, peak: 0.045, duration: 1.3 },
  { freq: 2210, peak: 0.025, duration: 0.95 },
]

/** Plays a soft three-partial temple bell chime using the Web Audio API. */
export function playTempleBell() {
  try {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtor) return

    if (!audioCtx) {
      audioCtx = new AudioCtor()
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume()
    }

    const now = audioCtx.currentTime
    for (const partial of PARTIALS) {
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(partial.freq, now)

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.linearRampToValueAtTime(partial.peak, now + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + partial.duration)

      osc.connect(gain)
      gain.connect(audioCtx.destination)
      osc.start(now)
      osc.stop(now + partial.duration + 0.05)
    }
  } catch {
    // Sound is an optional aid, never a requirement.
  }
}

