import type { Lang } from '../i18n.ts'

let ticket = 0

/** Reads a short phrase aloud. Stays quiet if this phone cannot speak. */
export function speak(text: string, lang: Lang) {
  try {
    const synth = window.speechSynthesis
    if (!synth || !text.trim()) return
    const mine = ++ticket
    synth.cancel()
    window.setTimeout(() => {
      if (mine !== ticket) return
      try {
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = lang === 'kn' ? 'kn-IN' : 'en-IN'
        utterance.rate = 0.9
        synth.speak(utterance)
      } catch {
        // Voice is a help, not a requirement.
      }
    }, 60)
  } catch {
    // Voice is a help, not a requirement.
  }
}
