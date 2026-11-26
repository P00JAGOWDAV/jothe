import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { SuccessCard } from '../components/dial/SuccessCard.tsx'
import { HelpIcon } from '../components/HelpIcon.tsx'
import { useSettings } from '../context/AppSettings.tsx'
import { AREAS, fill, headingClass, keyLabel, t, type CopyKey } from '../i18n.ts'
import { createChit } from '../lib/api.ts'
import { playTempleBell } from '../lib/bell.ts'
import { canonicalArea, loadProfile, saveProfile } from '../lib/profile.ts'
import { addTap, beginMeasuring, finishSession, readSession } from '../lib/session.ts'
import { speak } from '../lib/speak.ts'
import type { Chit, HelpType } from '../types.ts'

// All kinds of help except 'speak' (that one has its own voice page).
const WRITE_TYPES: HelpType[] = ['bill', 'doctor', 'medicine', 'phone', 'read', 'errand', 'chat', 'escort']

const SLOTS: Array<{ value: string; key: CopyKey }> = [
  { value: 'Morning', key: 'slotMorning' },
  { value: 'Afternoon', key: 'slotAfternoon' },
  { value: 'Evening', key: 'slotEvening' },
]

const NOTE_MAX = 160

/** /write: a simple typed form for elders who can type. Prefilled from the saved profile. */
export function WritePage() {
  const { lang, bellOn } = useSettings()
  const navigate = useNavigate()
  const saved = loadProfile()

  const [helpType, setHelpType] = useState<HelpType | null>(null)
  const [name, setName] = useState(saved?.name ?? '')
  const [area, setArea] = useState(saved?.area ?? '')
  const [phone, setPhone] = useState(saved?.phone ?? '')
  const [slot, setSlot] = useState('Morning')
  const [note, setNote] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [savedChit, setSavedChit] = useState<Chit | null>(null)

  // Start the timer and tap counter when the page opens (for the Impact page).
  useEffect(() => {
    beginMeasuring(true)
  }, [])

  /** Picks one help card and says its name aloud. */
  function pickType(type: HelpType) {
    addTap()
    setHelpType(type)
    setError(null)
    speak(keyLabel(lang, type), lang)
  }

  /** Checks the form, saves the chit, and shows the success card. */
  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    addTap()
    const cleanName = name.trim()
    const cleanArea = canonicalArea(area)
    const digits = phone.replace(/\D/g, '')

    // Friendly checks, one message at a time.
    if (!helpType) return setError(t(lang, 'errType'))
    if (!cleanName) return setError(t(lang, 'errName'))
    if (!cleanArea) return setError(t(lang, 'errArea'))
    if (digits.length !== 10) return setError(t(lang, 'errPhone'))

    setError(null)
    setSaving(true)
    try {
      saveProfile({ name: cleanName, area: cleanArea, phone: digits })
      const { post_seconds, taps } = readSession()
      const cleanNote = note.trim() || null
      const chit = await createChit({
        help_type: helpType,
        source: 'text',
        language: lang,
        elder_name: cleanName,
        area: cleanArea,
        phone: digits,
        time_slot: slot,
        note: cleanNote,
        original_text: cleanNote,
        english_text: null,
        post_seconds,
        taps,
      })
      finishSession()
      if (bellOn) playTempleBell()
      setSavedChit(chit)
      speak(t(lang, 'success'), lang)
    } catch {
      setError(t(lang, 'errSave'))
    } finally {
      setSaving(false)
    }
  }

  if (savedChit) {
    return (
      <div className="mx-auto w-full max-w-md px-4 pb-8 pt-2">
        <SuccessCard chit={savedChit} onDone={() => navigate('/')} />
      </div>
    )
  }

  const inputClass =
    'mt-1.5 min-h-14 w-full rounded-2xl border-2 border-zari bg-card px-4 py-3 text-[18px] text-ink'

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-10 pt-2">
      <h1 className={`text-center text-[32px] leading-tight font-medium text-silk ${headingClass(lang)}`}>
        {t(lang, 'pageWrite')}
      </h1>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-6">
        {/* Step 1: picture cards */}
        <fieldset>
          <legend className="text-[20px] font-bold text-terracotta">{t(lang, 'writeChoose')}</legend>
          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
            {WRITE_TYPES.map((type) => {
              const selected = helpType === type
              return (
                <motion.button
                  key={type}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  aria-pressed={selected}
                  onClick={() => pickType(type)}
                  className={`flex min-h-[112px] flex-col items-center justify-center gap-2 rounded-3xl border-2 px-2 py-3 text-center text-[17px] font-bold ${
                    selected ? 'border-silk bg-turmeric text-ink shadow-[4px_4px_0_#7B1E3A]' : 'border-zari bg-card text-ink'
                  }`}
                >
                  <HelpIcon name={type} className="h-10 w-10 text-silk" />
                  <span className="leading-tight">{keyLabel(lang, type)}</span>
                </motion.button>
              )
            })}
          </div>
        </fieldset>

        {/* Step 2: who and where */}
        <div className="grid gap-5 rounded-3xl border-2 border-zari bg-jasmine p-5 md:grid-cols-2">
          <div>
            <label htmlFor="write-name" className="block text-[18px] font-bold text-ink">
              {t(lang, 'name')}
            </label>
            <input id="write-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
          </div>

          <div>
            <label htmlFor="write-phone" className="block text-[18px] font-bold text-ink">
              {t(lang, 'phone')}
            </label>
            <input
              id="write-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="md:col-span-2">
            <span className="block text-[18px] font-bold text-ink">{t(lang, 'area')}</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {AREAS.map((item) => {
                const selected = canonicalArea(area) === item.value
                return (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      addTap()
                      setArea(item.value)
                    }}
                    className={`min-h-14 rounded-full border-2 px-4 py-2 text-[18px] font-bold ${
                      selected ? 'border-silk bg-silk text-white' : 'border-zari bg-card text-ink'
                    }`}
                  >
                    {lang === 'kn' ? item.kn : item.en}
                  </button>
                )
              })}
            </div>
            <label htmlFor="write-area" className="mt-3 block text-[18px] text-ink">
              {t(lang, 'areaOr')}
            </label>
            <input id="write-area" value={area} onChange={(e) => setArea(e.target.value)} className={inputClass} />
          </div>

          <fieldset className="md:col-span-2">
            <legend className="text-[18px] font-bold text-ink">{t(lang, 'whenGood')}</legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {SLOTS.map((item) => {
                const selected = slot === item.value
                return (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      addTap()
                      setSlot(item.value)
                    }}
                    className={`min-h-14 rounded-2xl border-2 px-2 py-2 text-[18px] font-bold ${
                      selected ? 'border-ink bg-ink text-white' : 'border-zari bg-card text-ink'
                    }`}
                  >
                    {t(lang, item.key)}
                  </button>
                )
              })}
            </div>
          </fieldset>

          <div className="md:col-span-2">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="write-note" className="block text-[18px] font-bold text-ink">
                {t(lang, 'noteLabel')}
              </label>
              <span className="text-[15px] text-terracotta tabular-nums" aria-live="polite">
                {fill('{n} / {max}', { n: String(note.length), max: String(NOTE_MAX) })}
              </span>
            </div>
            <textarea
              id="write-note"
              rows={3}
              maxLength={NOTE_MAX}
              value={note}
              placeholder={t(lang, 'noteHint')}
              onChange={(e) => setNote(e.target.value)}
              className={`${inputClass} font-hand text-[22px]`}
            />
          </div>
        </div>

        {error ? (
          <p role="alert" className="rounded-2xl border-2 border-silk bg-blush px-4 py-3 text-[18px] font-bold text-silk">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={saving}
          className="flex min-h-[64px] w-full items-center justify-center rounded-full bg-leaf px-6 py-4 text-[22px] font-bold text-white disabled:opacity-60"
        >
          {t(lang, 'sendChit')}
        </button>
      </form>
    </div>
  )
}
