let ticket = 0

/** Reads a short phrase aloud in the given language ('en', 'kn', or BCP-47 tag). Stays quiet if unsupported. */
export function speak(text: string, lang: string) {
  try {
    const synth = window.speechSynthesis
    if (!synth || !text.trim()) return
    const mine = ++ticket
    synth.cancel()
    window.setTimeout(() => {
      if (mine !== ticket) return
      try {
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = lang === 'kn' ? 'kn-IN' : lang === 'en' ? 'en-IN' : lang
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
