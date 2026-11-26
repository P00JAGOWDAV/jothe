import { Check, Heart, Phone, Undo2 } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useSettings } from '../context/AppSettings.tsx'
import { areaLabel, fill, headingClass, keyLabel, t, type CopyKey, type Lang } from '../i18n.ts'
import { SPEAK_LANGUAGES } from '../lib/speakLanguages.ts'
import type { Chit, Status } from '../types.ts'
import { HelpIcon } from './HelpIcon.tsx'
import { WashiTape } from './motifs/WashiTape.tsx'

/** Turns a chit id into a steady number, so each card keeps the same tilt and tape. */
function hashId(id: string): number {
  let hash = 0
  for (let i = 0; i < id.length; i += 1) hash = (hash * 31 + id.charCodeAt(i)) | 0
  return Math.abs(hash)
}

/** "5 min ago" style text in the chosen language. */
function timeAgo(lang: Lang, iso: string): string {
  const minutes = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
  if (minutes < 1) return t(lang, 'justNow')
  if (minutes < 60) return fill(t(lang, 'minAgo'), { n: String(minutes) })
  if (minutes < 1440) return fill(t(lang, 'hrAgo'), { n: String(Math.round(minutes / 60)) })
  return fill(t(lang, 'dayAgo'), { n: String(Math.round(minutes / 1440)) })
}

/** Shows "ಕನ್ನಡ", "हिन्दी" … for a voice chit's language code. */
function languageName(code: string | null): string | null {
  if (!code) return null
  const short = code.slice(0, 2)
  const found = SPEAK_LANGUAGES.find((item) => item.code.startsWith(short))
  return found ? found.nativeLabel : code
}

/** Translates a stored time slot ("Morning") into the chosen language. */
function slotLabel(lang: Lang, slot: string | null): string {
  const keys: Record<string, CopyKey> = { Morning: 'slotMorning', Afternoon: 'slotAfternoon', Evening: 'slotEvening' }
  const key = slot ? keys[slot] : undefined
  return key ? t(lang, key) : t(lang, 'anyTime')
}

const STAMP: Record<Status, { key: CopyKey; color: string }> = {
  open: { key: 'statusOpen', color: 'text-silk border-silk' },
  accepted: { key: 'statusAccepted', color: 'text-terracotta border-terracotta' },
  done: { key: 'statusDone', color: 'text-leaf border-leaf' },
}

/** One chit on the help board: a paper note held by washi tape, with actions for helpers. */
export function ChitCard({
  chit,
  index,
  busy,
  onTake,
  onDone,
  onDrop,
  onThanks,
}: {
  chit: Chit
  index: number
  busy: boolean
  onTake: () => void
  onDone: () => void
  onDrop: () => void
  onThanks: (hearts: number) => void
}) {
  const { lang } = useSettings()
  const reduced = useReducedMotion()
  const seed = hashId(chit.id)
  const tilt = ((seed % 41) - 20) / 10 // between -2 and +2 degrees
  const paper = seed % 2 === 0 ? 'bg-card' : 'bg-blush'
  const tape = seed % 3 === 0 ? 'kasuti' : 'ilkal'
  const text = chit.note ?? chit.original_text
  const language = chit.source === 'voice' ? languageName(chit.language) : null
  const stamp = STAMP[chit.status]
  const chitNumber = `#${String(chit.number).padStart(3, '0')}`

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: reduced ? 0 : Math.min(index, 12) * 0.06 }}
      style={{ rotate: `${tilt}deg` }}
      className={`relative mb-7 break-inside-avoid rounded-2xl border-2 border-zari/60 ${paper} px-5 pb-5 pt-6 shadow-[0_6px_14px_rgba(43,27,23,0.14)]`}
    >
      <WashiTape variant={tape} />

      {/* Number and time */}
      <div className="flex items-center justify-between text-[15px] text-terracotta">
        <span className="font-bold">{chitNumber}</span>
        <span>{timeAgo(lang, chit.created_at)}</span>
      </div>

      {/* Kind of help */}
      <h2 className={`mt-2 flex items-center gap-2 text-[22px] leading-tight font-medium text-silk ${headingClass(lang)}`}>
        <HelpIcon name={chit.help_type} className="h-7 w-7 shrink-0 text-terracotta" />
        <span>{keyLabel(lang, chit.help_type)}</span>
      </h2>

      {/* Voice chits: language badge and a player for the recording */}
      {language ? (
        <span className="mt-2 inline-flex items-center rounded-full border-2 border-zari bg-jasmine px-3 py-0.5 text-[15px] font-bold text-silk">
          {t(lang, 'voiceChit')} · {language}
        </span>
      ) : null}

      {/* The elder's own words, in handwriting */}
      {text ? <p className="mt-3 font-hand text-[24px] leading-snug text-ink">“{text}”</p> : null}

      {chit.audio_url ? (
        <audio controls preload="none" src={chit.audio_url} className="mt-3 w-full" />
      ) : null}

      <p className="mt-3 text-[17px] text-ink">
        <b>{chit.elder_name}</b> · {areaLabel(lang, chit.area)} · {slotLabel(lang, chit.time_slot)}
      </p>

      {/* Rubber-stamp status: bounces in each time the status changes */}
      <motion.span
        key={chit.status}
        initial={reduced ? false : { scale: 1.5, opacity: 0, rotate: -14 }}
        animate={{ scale: 1, opacity: 1, rotate: -6 }}
        transition={{ type: 'spring', stiffness: 420, damping: 14 }}
        className={`mt-3 inline-block rounded-md border-2 px-3 py-0.5 text-[16px] font-bold ${stamp.color}`}
      >
        {t(lang, stamp.key)}
        {chit.helper_name ? ` · ${fill(t(lang, 'withHelper'), { name: chit.helper_name })}` : ''}
      </motion.span>

      {/* Actions change with the status */}
      <div className="mt-4 flex flex-wrap gap-2">
        {chit.status === 'open' ? (
          <button
            type="button"
            disabled={busy}
            onClick={onTake}
            className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-silk px-5 py-2 text-[18px] font-bold text-white disabled:opacity-60"
          >
            {t(lang, 'take')}
          </button>
        ) : null}

        {chit.status === 'accepted' ? (
          <>
            {chit.phone ? (
              <a
                href={`tel:${chit.phone}`}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-terracotta bg-card px-4 py-2 text-[18px] font-bold text-terracotta"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>
                  {t(lang, 'callElder')} {chit.phone}
                </span>
              </a>
            ) : null}
            <button
              type="button"
              disabled={busy}
              onClick={onDone}
              className="inline-flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full bg-leaf px-4 py-2 text-[18px] font-bold text-white disabled:opacity-60"
            >
              <Check className="h-5 w-5" aria-hidden="true" />
              <span>{t(lang, 'markDone')}</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={onDrop}
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-zari bg-jasmine px-4 py-2 text-[18px] font-bold text-ink disabled:opacity-60"
            >
              <Undo2 className="h-5 w-5" aria-hidden="true" />
              <span>{t(lang, 'cantGo')}</span>
            </button>
          </>
        ) : null}

        {chit.status === 'done' ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[17px] font-bold text-ink">{t(lang, 'thanksLabel')}:</span>
            {[1, 2, 3].map((hearts) => {
              const on = hearts <= chit.thanks
              return (
                <button
                  key={hearts}
                  type="button"
                  disabled={busy}
                  aria-pressed={on}
                  aria-label={`${hearts} / 3`}
                  onClick={() => onThanks(hearts)}
                  className={`inline-flex min-h-14 min-w-14 items-center justify-center rounded-full border-2 ${
                    on ? 'border-silk bg-silk text-white' : 'border-zari bg-card text-silk'
                  }`}
                >
                  <Heart className={`h-6 w-6 ${on ? 'fill-white' : ''}`} aria-hidden="true" />
                </button>
              )
            })}
          </div>
        ) : null}
      </div>
    </motion.article>
  )
}
