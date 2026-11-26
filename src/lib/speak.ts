let ticket = 0
let recordingActive = false

/** Tells the guide voice whether the microphone is recording. While true, the guide stays silent. */
export function setRecordingActive(active: boolean) {
  recordingActive = active
  if (active) stopSpeaking()
}

/** Stops the guide voice immediately, including any sentence that was about to start. */
export function stopSpeaking() {
  ticket += 1 // cancels a sentence still waiting in the 60 ms timer below
  try {
    window.speechSynthesis?.cancel()
  } catch {
    // Voice is a help, not a requirement.
  }
}

/** Reads a short phrase aloud in the given language ('en', 'kn', or BCP-47 tag). Stays quiet if unsupported or while recording. */
export function speak(text: string, lang: string) {
  if (recordingActive) return // never let the guide voice get into a recording
  try {
    const synth = window.speechSynthesis
    if (!synth || !text.trim()) return
    const mine = ++ticket
    synth.cancel()
    window.setTimeout(() => {
      if (mine !== ticket || recordingActive) return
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
