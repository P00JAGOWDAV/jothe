import { useState, type FormEvent } from 'react'
import { AREAS, headingClass, t } from '../../i18n.ts'
import { useSettings } from '../../context/AppSettings.tsx'
import { canonicalArea, type ElderProfile } from '../../lib/profile.ts'

/** Collects the elder's name, area, and phone once so future chits are faster. */
export function ProfileForm({
  saving,
  error: saveError,
  onSubmit,
  onBack,
}: {
  saving: boolean
  error: string | null
  onSubmit: (profile: ElderProfile) => void
  onBack: () => void
}) {
  const { lang } = useSettings()
  const [name, setName] = useState('')
  const [area, setArea] = useState('')
  const [phone, setPhone] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  /** Checks the three fields and sends the saved profile back to the caller. */
  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const cleanName = name.trim()
    const cleanArea = canonicalArea(area)
    const digits = phone.replace(/\D/g, '')

    if (!cleanName) {
      setFormError(t(lang, 'errName'))
      return
    }
    if (!cleanArea) {
      setFormError(t(lang, 'errArea'))
      return
    }
    if (digits.length !== 10) {
      setFormError(t(lang, 'errPhone'))
      return
    }

    setFormError(null)
    onSubmit({ name: cleanName, area: cleanArea, phone: digits })
  }

  const shownError = formError ?? saveError

  return (
    <section className="rounded-3xl border-2 border-zari bg-card px-5 py-6">
      <h1 className={`text-[26px] leading-snug font-medium text-silk ${headingClass(lang)}`}>
        {t(lang, 'profileTitle')}
      </h1>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
        <div>
          <label htmlFor="elder-name" className="block text-[18px] font-bold text-ink">
            {t(lang, 'name')}
          </label>
          <input
            id="elder-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-1.5 min-h-14 w-full rounded-2xl border-2 border-zari bg-jasmine px-4 py-3 text-[18px] text-ink"
          />
        </div>

        <div>
          <span className="block text-[18px] font-bold text-ink">{t(lang, 'area')}</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {AREAS.map((item) => {
              const selected = canonicalArea(area) === item.value
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setArea(item.value)}
                  className={`min-h-14 rounded-full border-2 px-4 py-2 text-[18px] font-bold ${
                    selected ? 'border-silk bg-silk text-white' : 'border-zari bg-card text-ink'
                  }`}
                >
                  {lang === 'kn' ? item.kn : item.en}
                </button>
              )
            })}
          </div>
          <label htmlFor="elder-area" className="mt-3 block text-[18px] text-ink">
            {t(lang, 'areaOr')}
          </label>
          <input
            id="elder-area"
            type="text"
            value={area}
            onChange={(event) => setArea(event.target.value)}
            className="mt-1.5 min-h-14 w-full rounded-2xl border-2 border-zari bg-jasmine px-4 py-3 text-[18px] text-ink"
          />
        </div>

        <div>
          <label htmlFor="elder-phone" className="block text-[18px] font-bold text-ink">
            {t(lang, 'phone')}
          </label>
          <input
            id="elder-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="mt-1.5 min-h-14 w-full rounded-2xl border-2 border-zari bg-jasmine px-4 py-3 text-[18px] text-ink"
          />
        </div>

        {shownError ? (
          <p role="alert" className="rounded-2xl border-2 border-silk bg-blush px-4 py-3 text-[18px] font-bold text-silk">
            {shownError}
          </p>
        ) : null}

        <div className="flex flex-wrap gap-3 pt-1">
          <button
            type="submit"
            disabled={saving}
            className="min-h-14 flex-1 rounded-full bg-leaf px-6 py-3 text-[18px] font-bold text-white disabled:opacity-60"
          >
            {t(lang, 'saveSend')}
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={onBack}
            className="min-h-14 rounded-full bg-silk px-6 py-3 text-[18px] font-bold text-white disabled:opacity-60"
          >
            {t(lang, 'back')}
          </button>
        </div>
      </form>
    </section>
  )
}

