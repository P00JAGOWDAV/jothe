import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ConfirmCard } from '../components/dial/ConfirmCard.tsx'
import { Keypad } from '../components/dial/Keypad.tsx'
import { ProfileForm } from '../components/dial/ProfileForm.tsx'
import { SuccessCard } from '../components/dial/SuccessCard.tsx'
import { ChannapatnaToy } from '../components/ChannapatnaToy.tsx'
import { ChitJourney } from '../components/ChitJourney.tsx'
import { DidYouKnow } from '../components/DidYouKnow.tsx'
import { ElderQuote } from '../components/ElderQuote.tsx'
import { Greeting } from '../components/Greeting.tsx'
import { NamaskaraHands } from '../components/motifs/NamaskaraHands.tsx'
import { EldersIllustration, HelpersIllustration } from '../components/PeopleOfJothe.tsx'
import { useSettings } from '../context/AppSettings.tsx'
import { fill, headingClass, keyLabel, t } from '../i18n.ts'
import { createChit } from '../lib/api.ts'
import { playTempleBell } from '../lib/bell.ts'
import { DIAL_KEYS, type DialKey } from '../lib/keys.ts'
import { loadProfile, saveProfile, type ElderProfile } from '../lib/profile.ts'
import { addTap, beginMeasuring, finishSession, readSession } from '../lib/session.ts'
import { speak } from '../lib/speak.ts'
import type { Chit } from '../types.ts'

type Step = 'keypad' | 'confirm' | 'profile' | 'success'

/** Main Dial Jothe screen with the phone-style keypad and confirm flow. */
export function DialPage() {
  const { lang, bellOn } = useSettings()
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('keypad')
  const [selectedKey, setSelectedKey] = useState<DialKey | null>(null)
  const [savedChit, setSavedChit] = useState<Chit | null>(null)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)
  const [saveError, setSaveError] = useState<string | null>(null)

  useEffect(() => {
    beginMeasuring(true)
  }, [])

  /** Reads the current screen options aloud for the elder. */
  const readScreenAloud = useCallback(() => {
    if (step === 'confirm' && selectedKey?.helpType) {
      const label = keyLabel(lang, selectedKey.id)
      speak(fill(t(lang, 'pressed'), { digit: selectedKey.digit, label }), lang)
      return
    }
    const keysSummary = DIAL_KEYS.map((item) => `${item.digit}, ${keyLabel(lang, item.id)}`).join('. ')
    speak(`${t(lang, 'subtitle')}. ${keysSummary}`, lang)
  }, [lang, selectedKey, step])

  /** Handles pressing any keypad button on screen or physical keyboard. */
  const handleKeyPress = useCallback(
    (key: DialKey) => {
      navigator.vibrate?.(30)
      setNotice(null)
      setSaveError(null)
      const label = keyLabel(lang, key.id)

      if (key.action === 'confirm' && key.helpType) {
        addTap()
        setSelectedKey(key)
        setStep('confirm')
        speak(fill(t(lang, 'pressed'), { digit: key.digit, label }), lang)
        return
      }

      if (key.action === 'speak') {
        speak(label, lang)
        navigate('/speak')
        return
      }

      if (key.action === 'elderline') {
        speak(label, lang)
        window.location.href = 'tel:14567'
        return
      }

      if (key.action === 'volunteer') {
        const phone = import.meta.env.VITE_VOLUNTEER_PHONE?.trim()
        if (!phone) {
          const message = t(lang, 'noVolunteer')
          setNotice(message)
          speak(message, lang)
          return
        }
        speak(label, lang)
        window.location.href = `tel:${phone}`
        return
      }

      if (key.action === 'repeat') {
        readScreenAloud()
      }
    },
    [lang, navigate, readScreenAloud],
  )

  useEffect(() => {
    /** Lets desktop or keypad users press 0-9, *, and # on the keyboard. */
    function onKeyDown(event: KeyboardEvent) {
      if (step !== 'keypad') return
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return
      }
      const match = DIAL_KEYS.find((item) => item.digit === event.key)
      if (!match) return
      event.preventDefault()
      handleKeyPress(match)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleKeyPress, step])

  /** Saves the selected chit using the elder's profile and timing stats. */
  async function submitChit(profile: ElderProfile) {
    if (!selectedKey?.helpType) return
    setSaving(true)
    setSaveError(null)
    try {
      const { post_seconds, taps } = readSession()
      const chit = await createChit({
        help_type: selectedKey.helpType,
        source: 'keypad',
        language: lang,
        elder_name: profile.name,
        area: profile.area,
        phone: profile.phone,
        time_slot: null,
        note: null,
        original_text: null,
        english_text: null,
        post_seconds,
        taps,
      })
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

  /** Sends the chit right away, or asks for the profile if this is the first time. */
  function handleConfirmSend() {
    addTap()
    const profile = loadProfile()
    if (!profile) {
      setStep('profile')
      speak(t(lang, 'profileTitle'), lang)
      return
    }
    void submitChit(profile)
  }

  /** Saves the elder's profile once and immediately posts their waiting chit. */
  function handleProfileSubmit(profile: ElderProfile) {
    addTap()
    saveProfile(profile)
    void submitChit(profile)
  }

  /** Resets back to the keypad for another request. */
  function handleBackToKeypad() {
    setSelectedKey(null)
    setSavedChit(null)
    setSaveError(null)
    setNotice(null)
    setStep('keypad')
    beginMeasuring(true)
  }

  if (step !== 'keypad') {
    return (
      <div className="mx-auto w-full max-w-md px-4 pb-8 pt-2">
        {step === 'confirm' && selectedKey?.helpType ? (
          <div className="mt-2 space-y-4">
            <ConfirmCard
              digit={selectedKey.digit}
              helpType={selectedKey.helpType}
              saving={saving}
              onSend={handleConfirmSend}
              onBack={handleBackToKeypad}
            />
            {saveError ? (
              <p role="alert" className="rounded-2xl border-2 border-silk bg-blush px-4 py-3 text-[18px] font-bold text-silk">
                {saveError}
              </p>
            ) : null}
          </div>
        ) : null}

        {step === 'profile' ? (
          <div className="mt-2">
            <ProfileForm
              saving={saving}
              error={saveError}
              onSubmit={handleProfileSubmit}
              onBack={() => setStep('confirm')}
            />
          </div>
        ) : null}

        {step === 'success' && savedChit ? (
          <div className="mt-2">
            <SuccessCard chit={savedChit} onDone={handleBackToKeypad} />
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-8 pt-2">
      <div className="lg:grid lg:grid-cols-[1fr_minmax(0,28rem)_1fr] lg:grid-rows-[auto_auto_auto] lg:items-center lg:gap-x-6 lg:gap-y-4">
        <div className="hidden lg:col-start-1 lg:row-start-1 lg:flex lg:justify-center lg:self-end">
          <DidYouKnow />
        </div>
        <div className="hidden lg:col-start-1 lg:row-start-2 lg:flex lg:justify-center lg:self-end">
          <EldersIllustration />
        </div>
        <div className="hidden lg:col-start-1 lg:row-start-3 lg:flex lg:justify-center lg:self-start">
          <ElderQuote />
        </div>

        <div className="mx-auto w-full max-w-md lg:col-start-2 lg:row-start-1 lg:row-span-3 lg:self-center">
          <div className="flex items-center gap-3">
            <NamaskaraHands />
            <div>
              <Greeting />
              <p className={`text-[20px] font-medium text-terracotta ${headingClass(lang)}`}>
                {t(lang, 'subtitle')}
              </p>
            </div>
          </div>

          {notice ? (
            <p role="status" className="mt-3 rounded-2xl border-2 border-zari bg-blush px-4 py-3 text-[18px] font-bold text-ink">
              {notice}
            </p>
          ) : null}

          <div className="mt-4">
            <Keypad onPress={handleKeyPress} />
          </div>

          <div className="mt-6 flex flex-col items-center gap-3">
            <Link
              to="/write"
              className="inline-flex min-h-14 items-center justify-center rounded-full border-2 border-zari bg-card px-7 py-3 text-[18px] font-bold text-terracotta"
            >
              {t(lang, 'writeInstead')}
            </Link>
            <Link
              to="/board"
              className="inline-flex min-h-14 items-center justify-center px-4 text-[18px] font-bold text-terracotta underline decoration-2 underline-offset-4"
            >
              {t(lang, 'students')}
            </Link>
          </div>

          <div className="mt-5 space-y-4 lg:hidden">
            <ElderQuote />
            <ChitJourney />
          </div>
        </div>

        <div className="hidden lg:col-start-3 lg:row-start-1 lg:flex lg:justify-center lg:self-end">
          <ChitJourney />
        </div>
        <div className="hidden lg:col-start-3 lg:row-start-2 lg:flex lg:justify-center lg:self-end">
          <HelpersIllustration />
        </div>
        <div className="hidden lg:col-start-3 lg:row-start-3 lg:flex lg:justify-center lg:self-start">
          <ChannapatnaToy />
        </div>
      </div>
    </div>
  )
}
