import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Check, Mic, Phone, Play, RotateCcw, Square, X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { ProfileForm } from '../components/dial/ProfileForm.tsx'
import { SuccessCard } from '../components/dial/SuccessCard.tsx'
import { useSettings } from '../context/AppSettings.tsx'
import { fill, headingClass, t } from '../i18n.ts'
import { createChit } from '../lib/api.ts'
import { playTempleBell } from '../lib/bell.ts'
import { loadProfile, saveProfile, type ElderProfile } from '../lib/profile.ts'
import { addTap, beginMeasuring, finishSession, readSession } from '../lib/session.ts'
import { setRecordingActive, speak, stopSpeaking } from '../lib/speak.ts'
import { SPEAK_LANGUAGES, type SpeakLanguage } from '../lib/speakLanguages.ts'
import type { Chit } from '../types.ts'

type SpeakStep = 'language' | 'record' | 'review' | 'profile' | 'success'

interface SpeechRecognitionAlternativeLike {
  transcript: string
}

interface SpeechRecognitionResultLike {
  isFinal: boolean
  length: number
  [index: number]: SpeechRecognitionAlternativeLike
}

interface SpeechRecognitionEventLike {
  results: {
    length: number
    [index: number]: SpeechRecognitionResultLike
  }
}

interface SpeechRecognitionInstance {
  lang: string
  interimResults: boolean
  continuous: boolean
  onresult: ((event: SpeechRecognitionEventLike) => void) | null
  onerror: (() => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance

const MAX_SECONDS = 60
const RING_RADIUS = 76
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

/** Returns the browser's SpeechRecognition constructor if supported. */
function getRecognitionCtor(): SpeechRecognitionCtor | null {
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor
    webkitSpeechRecognition?: SpeechRecognitionCtor
  }
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null
}

/** Voice recording and live transcription flow at /speak. */
export function SpeakPage() {
  const { lang, bellOn } = useSettings()
  const reduced = useReducedMotion()
  const navigate = useNavigate()

  const [step, setStep] = useState<SpeakStep>('language')
  const [selectedLang, setSelectedLang] = useState<SpeakLanguage>(SPEAK_LANGUAGES[0]!)
  const [recording, setRecording] = useState(false)
  const [elapsedMs, setElapsedMs] = useState(0)
  const [liveTranscript, setLiveTranscript] = useState('')
  const [transcript, setTranscript] = useState('')
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [speechSupported] = useState(() => getRecognitionCtor() !== null)
  const [micDenied, setMicDenied] = useState(false)
  const [volunteerNotice, setVolunteerNotice] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)
  const [savedChit, setSavedChit] = useState<Chit | null>(null)

  const recorderRef = useRef<MediaRecorder | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)
  const timerRef = useRef<number | null>(null)
  const shouldReviewRef = useRef(false)
  const transcriptRef = useRef('')
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const audioUrl = useMemo(() => (audioBlob ? URL.createObjectURL(audioBlob) : null), [audioBlob])

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl)
    }
  }, [audioUrl])

  useEffect(() => {
    beginMeasuring(true)
    speak(t(lang, 'speakChooseLang'), lang)
    // Only announce step 1 on initial landing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** Stops any active microphone stream, recorder, timer, and speech recognizer. */
  const cleanupCapture = useCallback((goToReview: boolean) => {
    shouldReviewRef.current = goToReview
    setRecordingActive(false) // guide voice may speak again
    if (timerRef.current) {
      window.clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop()
      } catch {
        // Ignore already-stopped recognition.
      }
      recognitionRef.current = null
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop()
      } catch {
        // Ignore already-stopped recorder.
      }
    } else if (!goToReview && streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setRecording(false)
  }, [])

  useEffect(() => {
    return () => {
      cleanupCapture(false)
    }
  }, [cleanupCapture])

  /** Picks one of the 6 spoken languages and moves to the mic screen. */
  const pickLanguage = useCallback((chosen: SpeakLanguage) => {
    addTap()
    navigator.vibrate?.(30)
    setSelectedLang(chosen)
    setMicDenied(false)
    setVolunteerNotice(null)
    setElapsedMs(0)
    setLiveTranscript('')
    transcriptRef.current = ''
    setStep('record')
    speak(chosen.promptTapMic, chosen.code)
  }, [])

  /** Stops recording and advances to the review screen once audio is ready. */
  const stopRecording = useCallback(() => {
    addTap()
    cleanupCapture(true)
  }, [cleanupCapture])

  /** Requests microphone permission on tap, then starts MediaRecorder and SpeechRecognition. */
  const startRecording = useCallback(async () => {
    addTap()
    setMicDenied(false)
    setVolunteerNotice(null)
    setSaveError(null)
    setElapsedMs(0)
    setLiveTranscript('')
    transcriptRef.current = ''

    // Silence the guide and block it from speaking while the mic is on.
    stopSpeaking()
    setRecordingActive(true)

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setRecordingActive(false)
      setMicDenied(true)
      speak(t(lang, 'speakMicDenied'), lang)
      return
    }

    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      setRecordingActive(false)
      setMicDenied(true)
      speak(t(lang, 'speakMicDenied'), lang)
      return
    }

    // Wait 200 ms so the last sound of the guide voice has fully stopped before we listen.
    await new Promise((resolve) => window.setTimeout(resolve, 200))

    streamRef.current = stream
    const chunks: BlobPart[] = []
    let recorder: MediaRecorder
    try {
      recorder = new MediaRecorder(stream)
    } catch {
      stream.getTracks().forEach((track) => track.stop())
      streamRef.current = null
      setRecordingActive(false)
      setMicDenied(true)
      speak(t(lang, 'speakMicDenied'), lang)
      return
    }

    recorderRef.current = recorder
    shouldReviewRef.current = false

    recorder.ondataavailable = (event: BlobEvent) => {
      if (event.data.size > 0) chunks.push(event.data)
    }

    recorder.onstop = () => {
      stream.getTracks().forEach((track) => track.stop())
      streamRef.current = null
      recorderRef.current = null

      if (!shouldReviewRef.current) return
      const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' })
      setAudioBlob(blob)
      setTranscript(transcriptRef.current.trim())
      setStep('review')
      speak(selectedLang.promptReview, selectedLang.code)
    }

    const RecognitionCtor = getRecognitionCtor()
    if (RecognitionCtor) {
      try {
        const recognition = new RecognitionCtor()
        recognition.lang = selectedLang.code
        recognition.interimResults = true
        recognition.continuous = true
        recognition.onresult = (event: SpeechRecognitionEventLike) => {
          let finalText = ''
          let interimText = ''
          for (let i = 0; i < event.results.length; i += 1) {
            const result = event.results[i]
            if (!result) continue
            const part = result[0]?.transcript ?? ''
            if (result.isFinal) {
              finalText += `${part} `
            } else {
              interimText += part
            }
          }
          const combined = `${finalText}${interimText}`.trim()
          transcriptRef.current = combined
          setLiveTranscript(combined)
        }
        recognition.onerror = () => {
          // Keep MediaRecorder running even if SpeechRecognition fails.
        }
        recognition.start()
        recognitionRef.current = recognition
      } catch {
        // Keep MediaRecorder running if SpeechRecognition cannot start.
      }
    }

    recorder.start()
    setRecording(true)
    const startedAt = Date.now()
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt
      setElapsedMs(Math.min(elapsed, MAX_SECONDS * 1000))
      if (elapsed >= MAX_SECONDS * 1000) {
        cleanupCapture(true)
      }
    }, 200)
  }, [cleanupCapture, lang, selectedLang])

  /** Goes back one step cleanly (stopping capture or playback if active). */
  const handleBack = useCallback(() => {
    if (step === 'language') {
      navigate('/')
      return
    }
    if (step === 'record') {
      cleanupCapture(false)
      setMicDenied(false)
      setStep('language')
      speak(t(lang, 'speakChooseLang'), lang)
      return
    }
    if (step === 'review') {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.currentTime = 0
      }
      setPlaying(false)
      setAudioBlob(null)
      setStep('record')
      speak(selectedLang.promptTapMic, selectedLang.code)
      return
    }
    if (step === 'profile') {
      setStep('review')
    }
  }, [cleanupCapture, lang, navigate, selectedLang, step])

  useEffect(() => {
    /** Physical keys 1-6 pick a language on Step 1; Escape goes back one step. */
    function onKeyDown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const target = event.target as HTMLElement | null
      const inField =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')

      if (event.key === 'Escape' && step !== 'success' && !saving && !inField) {
        event.preventDefault()
        handleBack()
        return
      }

      if (step === 'language' && !inField) {
        const match = SPEAK_LANGUAGES.find((item) => item.digit === event.key)
        if (match) {
          event.preventDefault()
          pickLanguage(match)
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleBack, pickLanguage, saving, step])

  /** Plays or stops the recorded audio preview. */
  function togglePlayback() {
    addTap()
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      audio.currentTime = 0
      setPlaying(false)
      return
    }
    void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }

  /** Saves the voice chit with transcript and audio recording. */
  async function submitVoiceChit(profile: ElderProfile) {
    setSaving(true)
    setSaveError(null)
    try {
      const cleanText = transcript.trim() || null
      const { post_seconds, taps } = readSession()
      const chit = await createChit(
        {
          help_type: 'speak',
          source: 'voice',
          language: selectedLang.code,
          elder_name: profile.name,
          area: profile.area,
          phone: profile.phone,
          time_slot: null,
          note: cleanText,
          original_text: cleanText,
          english_text: null,
          post_seconds,
          taps,
        },
        audioBlob ?? undefined,
      )
      finishSession()
      if (bellOn) playTempleBell()
      setSavedChit(chit)
      setStep('success')
      speak(t(lang, 'success'), lang)
    } catch {
      setSaveError(t(lang, 'errSave'))
    } finally {
      setSaving(false)
    }
  }

  /** Starts sending the voice chit, or opens the first-time profile form. */
  function handleSendClick() {
    addTap()
    if (audioRef.current) {
      audioRef.current.pause()
      setPlaying(false)
    }
    const profile = loadProfile()
    if (!profile) {
      setStep('profile')
      speak(t(lang, 'profileTitle'), lang)
      return
    }
    void submitVoiceChit(profile)
  }

  /** Saves the first-time profile and submits the voice chit. */
  function handleProfileSubmit(profile: ElderProfile) {
    addTap()
    saveProfile(profile)
    void submitVoiceChit(profile)
  }

  const secondsLeft = Math.max(0, MAX_SECONDS - Math.floor(elapsedMs / 1000))
  const progress = Math.min(1, elapsedMs / (MAX_SECONDS * 1000))
  const dashOffset = RING_CIRCUMFERENCE * progress
  const volunteerPhone = import.meta.env.VITE_VOLUNTEER_PHONE?.trim()
  const otherLang = lang === 'kn' ? 'en' : 'kn'

  return (
    <div className="mx-auto w-full max-w-md px-4 pb-8 pt-2">
      {step === 'language' ? (
        <section>
          <h1 className={`text-center text-[32px] leading-tight font-medium text-silk ${headingClass(lang)}`}>
            {t(lang, 'pageSpeak')}
          </h1>
          <p className="mt-1 text-center text-[20px] font-medium text-terracotta">
            {t(lang, 'speakChooseLang')}
          </p>

          <div className="mt-5 grid grid-cols-3 gap-3" role="group" aria-label={t(lang, 'speakChooseLang')}>
            {SPEAK_LANGUAGES.map((item) => (
              <motion.button
                key={item.code}
                type="button"
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 520, damping: 14 }}
                onClick={() => pickLanguage(item)}
                aria-label={`${item.digit}. ${item.nativeLabel}`}
                className="flex min-h-[96px] flex-col items-center justify-center rounded-3xl border-2 border-zari bg-card px-1 py-2 text-ink"
              >
                <span className="font-body text-[44px] leading-none font-bold text-silk">{item.digit}</span>
                <span className="mt-1 text-center text-[17px] leading-tight font-bold text-ink">
                  {item.nativeLabel}
                </span>
              </motion.button>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-14 items-center gap-2 rounded-full bg-silk px-7 py-3 text-[18px] font-bold text-white"
            >
              <X className="h-6 w-6" aria-hidden="true" />
              <span>{t(lang, 'back')}</span>
            </button>
          </div>
        </section>
      ) : null}

      {step === 'record' ? (
        <section className="rounded-3xl border-2 border-zari bg-card px-5 py-6 text-center">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex min-h-10 items-center rounded-full border-2 border-zari bg-jasmine px-4 py-1 text-[18px] font-bold text-silk">
              {selectedLang.nativeLabel}
            </span>
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-14 items-center gap-1.5 rounded-full bg-silk px-5 py-2 text-[18px] font-bold text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
              <span>{t(lang, 'back')}</span>
            </button>
          </div>

          <p className="mt-5 text-[20px] font-bold text-terracotta">
            {recording ? t(lang, 'speakTapStop') : t(lang, 'speakTapStart')}
          </p>

          {/* Huge round turmeric mic button inside a 60 s countdown SVG ring */}
          <div className="relative mx-auto mt-4 flex h-44 w-44 items-center justify-center">
            <svg viewBox="0 0 180 180" className="pointer-events-none absolute inset-0 h-44 w-44 -rotate-90" aria-hidden="true">
              <circle cx="90" cy="90" r={RING_RADIUS} fill="none" stroke="#EBDCCB" strokeWidth="10" />
              <circle
                cx="90"
                cy="90"
                r={RING_RADIUS}
                fill="none"
                stroke="#7B1E3A"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
              />
            </svg>

            <motion.button
              type="button"
              onClick={recording ? stopRecording : () => void startRecording()}
              aria-label={recording ? t(lang, 'speakTapStop') : t(lang, 'speakTapStart')}
              animate={recording && !reduced ? { scale: [1, 1.07, 1] } : { scale: 1 }}
              transition={recording && !reduced ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } : undefined}
              className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 border-zari bg-turmeric text-ink shadow-sm"
            >
              {recording ? (
                <Square className="h-11 w-11 fill-ink" aria-hidden="true" />
              ) : (
                <Mic className="h-12 w-12" aria-hidden="true" />
              )}
            </motion.button>
          </div>

          <p className="mt-2 text-[22px] font-bold tabular-nums text-silk">
            {fill(t(lang, 'speakSecondsLeft'), { seconds: String(secondsLeft) })}
          </p>

          {!speechSupported ? (
            <p className="mt-4 rounded-2xl border-2 border-stone bg-jasmine px-4 py-3 text-[18px] text-ink">
              {t(lang, 'speakNoSpeechSupport')}
            </p>
          ) : null}

          {liveTranscript ? (
            <div
              aria-live="polite"
              className="mt-4 rounded-2xl border-2 border-zari bg-jasmine px-4 py-3 text-left text-[22px] leading-snug text-ink"
            >
              {liveTranscript}
            </div>
          ) : null}

          {micDenied ? (
            <div role="alert" className="mt-5 rounded-2xl border-2 border-silk bg-blush p-4 text-left">
              <p className="text-[18px] font-bold text-silk">{t(lang, 'speakMicDenied')}</p>
              <p className="mt-2 text-[18px] text-ink">{t(otherLang, 'speakMicDenied')}</p>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => void startRecording()}
                  className="inline-flex min-h-14 flex-1 items-center justify-center rounded-full bg-turmeric px-5 py-3 text-[18px] font-bold text-ink"
                >
                  {t(lang, 'tryAgain')}
                </button>
                {volunteerPhone ? (
                  <a
                    href={`tel:${volunteerPhone}`}
                    className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-leaf px-5 py-3 text-[18px] font-bold text-white"
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    <span>{t(lang, 'callVolunteer')}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setVolunteerNotice(t(lang, 'noVolunteer'))}
                    className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-leaf px-5 py-3 text-[18px] font-bold text-white"
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    <span>{t(lang, 'callVolunteer')}</span>
                  </button>
                )}
              </div>

              {volunteerNotice ? (
                <p className="mt-3 text-[18px] font-bold text-silk">{volunteerNotice}</p>
              ) : null}
            </div>
          ) : null}
        </section>
      ) : null}

      {step === 'review' ? (
        <section className="rounded-3xl border-2 border-zari bg-card px-5 py-6">
          <div className="flex items-center justify-between gap-2">
            <h1 className={`text-[28px] leading-tight font-medium text-silk ${headingClass(lang)}`}>
              {t(lang, 'speakReviewTitle')}
            </h1>
            <span className="inline-flex min-h-10 items-center rounded-full border-2 border-zari bg-jasmine px-3 py-1 text-[16px] font-bold text-silk">
              {selectedLang.nativeLabel}
            </span>
          </div>

          <label htmlFor="voice-transcript" className="mt-4 block text-[18px] font-bold text-ink">
            {t(lang, 'speakTranscriptLabel')}
          </label>
          <textarea
            id="voice-transcript"
            rows={4}
            value={transcript}
            onChange={(event) => setTranscript(event.target.value)}
            placeholder={t(lang, 'speakTranscriptPlaceholder')}
            className="mt-2 min-h-36 w-full rounded-2xl border-2 border-zari bg-jasmine p-4 text-[20px] leading-relaxed text-ink"
          />

          <audio ref={audioRef} src={audioUrl ?? undefined} onEnded={() => setPlaying(false)} />

          <div className="mt-4 flex flex-wrap gap-3">
            {audioUrl ? (
              <button
                type="button"
                onClick={togglePlayback}
                className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full border-2 border-zari bg-jasmine px-5 py-3 text-[18px] font-bold text-terracotta"
              >
                {playing ? <Square className="h-5 w-5 fill-terracotta" aria-hidden="true" /> : <Play className="h-5 w-5 fill-terracotta" aria-hidden="true" />}
                <span>{playing ? t(lang, 'speakStopPlay') : t(lang, 'speakPlay')}</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full border-2 border-zari bg-blush px-5 py-3 text-[18px] font-bold text-ink"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              <span>{t(lang, 'speakRecordAgain')}</span>
            </button>
          </div>

          {saveError ? (
            <p role="alert" className="mt-4 rounded-2xl border-2 border-silk bg-blush px-4 py-3 text-[18px] font-bold text-silk">
              {saveError}
            </p>
          ) : null}

          <button
            type="button"
            disabled={saving}
            onClick={handleSendClick}
            className="mt-5 flex min-h-[64px] w-full items-center justify-center gap-2 rounded-full bg-leaf px-6 py-4 text-[20px] font-bold text-white disabled:opacity-60"
          >
            <Check className="h-7 w-7" aria-hidden="true" />
            <span>{t(lang, 'speakSendChit')}</span>
          </button>
        </section>
      ) : null}

      {step === 'profile' ? (
        <ProfileForm
          saving={saving}
          error={saveError}
          onSubmit={handleProfileSubmit}
          onBack={() => setStep('review')}
        />
      ) : null}

      {step === 'success' && savedChit ? (
        <SuccessCard chit={savedChit} onDone={() => navigate('/')} />
      ) : null}
    </div>
  )
}

