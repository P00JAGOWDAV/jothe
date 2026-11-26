import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Download } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { CountUp } from '../components/CountUp.tsx'
import { HelpIcon } from '../components/HelpIcon.tsx'
import { RangoliDivider } from '../components/motifs/RangoliDivider.tsx'
import { useSettings } from '../context/AppSettings.tsx'
import { fill, headingClass, keyLabel, SUS_KEYS, t, type CopyKey, type Lang } from '../i18n.ts'
import { getChits, getSusScores, saveSusScore } from '../lib/api.ts'
import { average, downloadCsv, improvementPercent, median, susLabel, susScore, toCsv } from '../lib/stats.ts'
import type { Chit, HelpType, Source, SusScore } from '../types.ts'

const BASELINE_KEY = 'jothe-baseline'
const HELP_TYPES: HelpType[] = ['bill', 'doctor', 'medicine', 'phone', 'read', 'errand', 'chat', 'escort', 'speak']
const SOURCES: Array<{ value: Source; key: CopyKey }> = [
  { value: 'keypad', key: 'srcKeypad' },
  { value: 'voice', key: 'srcVoice' },
  { value: 'text', key: 'srcText' },
]
const ROLES: Array<{ value: string; key: CopyKey }> = [
  { value: 'Elder', key: 'roleElder' },
  { value: 'Student helper', key: 'roleHelper' },
  { value: 'Family member', key: 'roleFamily' },
]
const LABEL_KEYS: Record<ReturnType<typeof susLabel>, CopyKey> = {
  excellent: 'susExcellent',
  good: 'susGood',
  ok: 'susOk',
  poor: 'susPoor',
}

/** Minutes between a chit being sent and a helper accepting it. */
function waitMinutes(chit: Chit): number | null {
  if (!chit.accepted_at) return null
  return (new Date(chit.accepted_at).getTime() - new Date(chit.created_at).getTime()) / 60000
}

/** SUS word ("Good") in the chosen language. */
function susWord(lang: Lang, score: number): string {
  return t(lang, LABEL_KEYS[susLabel(score)])
}

/** /impact: live numbers, efficiency vs the old way, the SUS survey and CSV downloads. */
export function ImpactPage() {
  const { lang } = useSettings()
  const reduced = useReducedMotion()
  const [chits, setChits] = useState<Chit[]>([])
  const [scores, setScores] = useState<SusScore[]>([])
  const [includeDemo, setIncludeDemo] = useState(false)
  const [baseline, setBaseline] = useState(() => {
    try {
      return localStorage.getItem(BASELINE_KEY) ?? ''
    } catch {
      return ''
    }
  })

  // Survey form state: ten answers (0 = not answered yet).
  const [role, setRole] = useState('Elder')
  const [answers, setAnswers] = useState<number[]>(() => Array(10).fill(0))
  const [surveyError, setSurveyError] = useState<string | null>(null)
  const [lastScore, setLastScore] = useState<number | null>(null)

  useEffect(() => {
    void getChits().then(setChits)
    void getSusScores().then(setScores)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(BASELINE_KEY, baseline)
    } catch {
      // Not saved; it can be typed again.
    }
  }, [baseline])

  // Only real chits are measured, unless the demo box is ticked.
  const data = useMemo(() => chits.filter((chit) => includeDemo || !chit.is_demo), [chits, includeDemo])

  const total = data.length
  const done = data.filter((chit) => chit.status === 'done')
  const donePercent = total ? (done.length / total) * 100 : 0
  const helpers = new Set(data.map((chit) => chit.helper_name).filter(Boolean)).size
  const medianSeconds = median(data.map((chit) => chit.post_seconds).filter((n): n is number => n !== null && n > 0))
  const medianTaps = median(data.map((chit) => chit.taps).filter((n): n is number => n !== null && n > 0))
  const medianWait = median(data.map(waitMinutes).filter((n): n is number => n !== null))
  const avgSus = average(scores.map((s) => s.score))
  const avgThanks = average(done.map((chit) => chit.thanks).filter((n) => n > 0))

  const typeCounts = HELP_TYPES.map((type) => ({ type, count: data.filter((chit) => chit.help_type === type).length }))
  const maxType = Math.max(1, ...typeCounts.map((item) => item.count))
  const sourceCounts = SOURCES.map((item) => ({ ...item, count: data.filter((chit) => chit.source === item.value).length }))

  const baseMinutes = Number(baseline)

  const tiles: Array<{ value: number | null; decimals?: number; suffix?: string; key: CopyKey; color: string }> = [
    { value: total, key: 'mTotal', color: 'text-silk' },
    { value: donePercent, suffix: '%', key: 'mDone', color: 'text-leaf' },
    { value: helpers, key: 'mHelpers', color: 'text-terracotta' },
    { value: medianSeconds, suffix: t(lang, 'unitSec'), key: 'mSeconds', color: 'text-silk' },
    { value: medianTaps, decimals: medianTaps !== null && medianTaps % 1 ? 1 : 0, key: 'mTaps', color: 'text-silk' },
    { value: medianWait, suffix: t(lang, 'unitMin'), key: 'mWait', color: 'text-terracotta' },
    { value: avgSus, decimals: 1, key: 'mSus', color: 'text-leaf' },
    { value: avgThanks, decimals: 1, suffix: ' ♥', key: 'mThanks', color: 'text-silk' },
  ]

  /** Checks all ten answers, works out the SUS score and saves it. */
  async function submitSurvey(event: FormEvent) {
    event.preventDefault()
    if (answers.some((answer) => answer === 0)) {
      setSurveyError(t(lang, 'susMissing'))
      return
    }
    const score = susScore(answers)
    const saved = await saveSusScore({ role, answers, score })
    setScores((list) => [...list, saved])
    setLastScore(score)
    setSurveyError(null)
    setAnswers(Array(10).fill(0))
  }

  /** Downloads every chit (without the long audio data) for the report. */
  function exportChits() {
    const rows = chits.map((chit) => ({ ...chit, has_audio: chit.audio_url ? 'yes' : 'no' }))
    const columns = [
      'number', 'created_at', 'help_type', 'source', 'language', 'area', 'time_slot', 'status', 'helper_name',
      'accepted_at', 'done_at', 'thanks', 'post_seconds', 'taps', 'has_audio', 'is_demo',
    ]
    downloadCsv('jothe-chits.csv', toCsv(rows, columns))
  }

  /** Downloads every SUS survey. */
  function exportSus() {
    const rows = scores.map((s) => ({ ...s, answers: s.answers.join(' ') }))
    downloadCsv('jothe-sus.csv', toCsv(rows, ['created_at', 'role', 'score', 'answers']))
  }

  const panel = 'rounded-3xl border-2 border-zari bg-card p-5'
  const h2 = `text-[24px] leading-tight font-medium text-silk ${headingClass(lang)}`

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-12 pt-2">
      <div className="text-center">
        <h1 className={`text-[32px] leading-tight font-medium text-silk ${headingClass(lang)}`}>{t(lang, 'pageImpact')}</h1>
        <p className="mx-auto mt-1 max-w-2xl text-[18px] text-terracotta">{t(lang, 'impactSubtitle')}</p>
        <label className="mt-3 inline-flex min-h-12 cursor-pointer items-center gap-3 text-[17px] text-ink">
          <input
            type="checkbox"
            checked={includeDemo}
            onChange={(e) => setIncludeDemo(e.target.checked)}
            className="h-6 w-6 accent-silk"
          />
          {t(lang, 'includeDemo')}
        </label>
      </div>

      {total === 0 ? (
        <p className="mx-auto mt-4 max-w-2xl rounded-2xl border-2 border-stone bg-jasmine px-4 py-3 text-center text-[18px] text-ink">
          {t(lang, 'noData')}
        </p>
      ) : null}

      {/* Number tiles */}
      <section className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {tiles.map((tile, index) => (
          <motion.div
            key={tile.key}
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : index * 0.06 }}
            className="rounded-2xl border-2 border-stone bg-card px-4 py-4"
          >
            <div className={`font-heading text-[36px] leading-none font-bold ${tile.color}`}>
              {tile.value === null ? '–' : <CountUp value={tile.value} decimals={tile.decimals ?? 0} suffix={tile.suffix ?? ''} />}
            </div>
            <div className="mt-2 text-[16px] leading-snug text-ink">
              {t(lang, tile.key)}
              {tile.key === 'mSus' ? ` · ${scores.length}` : ''}
            </div>
          </motion.div>
        ))}
      </section>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {/* Chits by type */}
        <section className={panel}>
          <h2 className={h2}>{t(lang, 'byType')}</h2>
          <ul className="mt-4 space-y-2.5">
            {typeCounts.map(({ type, count }) => (
              <li key={type} className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)_2.5rem] items-center gap-3 text-[16px]">
                <span className="flex items-center gap-2 truncate text-ink">
                  <HelpIcon name={type} className="h-5 w-5 shrink-0 text-terracotta" />
                  <span className="truncate">{keyLabel(lang, type)}</span>
                </span>
                <span className="h-5 overflow-hidden rounded-full bg-stone">
                  <motion.span
                    className="block h-full rounded-full bg-turmeric"
                    initial={{ width: reduced ? `${(count / maxType) * 100}%` : 0 }}
                    animate={{ width: `${(count / maxType) * 100}%` }}
                    transition={{ duration: reduced ? 0 : 0.8 }}
                  />
                </span>
                <span className="text-right font-bold tabular-nums text-ink">{count}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-5">
          {/* Keypad / voice / typed */}
          <section className={panel}>
            <h2 className={h2}>{t(lang, 'bySource')}</h2>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {sourceCounts.map((item) => (
                <div key={item.value} className="rounded-2xl bg-jasmine px-3 py-3 text-center">
                  <div className="font-heading text-[30px] font-bold text-silk">
                    {total ? Math.round((item.count / total) * 100) : 0}%
                  </div>
                  <div className="text-[16px] text-ink">
                    {t(lang, item.key)} · {item.count}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Efficiency vs the old way */}
          <section className={panel}>
            <h2 className={h2}>{t(lang, 'effTitle')}</h2>
            <p className="mt-2 text-[16px] text-ink">{t(lang, 'effHelp')}</p>
            <label htmlFor="baseline" className="mt-3 block text-[17px] font-bold text-ink">
              {t(lang, 'effInput')}
            </label>
            <input
              id="baseline"
              type="number"
              min="1"
              inputMode="numeric"
              value={baseline}
              onChange={(e) => setBaseline(e.target.value)}
              className="mt-1.5 min-h-14 w-full max-w-xs rounded-2xl border-2 border-zari bg-jasmine px-4 py-3 text-[18px] text-ink"
            />
            <p className="mt-3 rounded-2xl bg-blush px-4 py-3 text-[18px] font-bold text-silk" aria-live="polite">
              {baseMinutes > 0 && medianWait !== null
                ? fill(t(lang, improvementPercent(baseMinutes, medianWait) > 0 ? 'effResult' : 'effSlower'), {
                    p: String(Math.round(improvementPercent(baseMinutes, medianWait))),
                    jothe: String(Math.round(medianWait)),
                    base: String(Math.round(baseMinutes)),
                  })
                : t(lang, 'effEmpty')}
            </p>
          </section>
        </div>
      </div>

      <RangoliDivider className="mx-auto my-6 h-20 w-56" />

      {/* SUS survey */}
      <section className={panel}>
        <h2 className={h2}>{t(lang, 'susTitle')}</h2>
        <p className="mt-2 text-[17px] text-ink">{t(lang, 'susHelp')}</p>

        <form onSubmit={(e) => void submitSurvey(e)} noValidate className="mt-4">
          <label htmlFor="sus-role" className="block text-[17px] font-bold text-ink">
            {t(lang, 'susRole')}
          </label>
          <select
            id="sus-role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1.5 min-h-14 w-full max-w-xs rounded-2xl border-2 border-zari bg-jasmine px-4 py-3 text-[18px] text-ink"
          >
            {ROLES.map((item) => (
              <option key={item.value} value={item.value}>
                {t(lang, item.key)}
              </option>
            ))}
          </select>

          <ol className="mt-5 space-y-5">
            {SUS_KEYS.map((key, index) => (
              <li key={key}>
                <fieldset>
                  <legend className="text-[18px] text-ink">
                    <b className="text-silk">{index + 1}.</b> {t(lang, key)}
                  </legend>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="hidden w-28 text-right text-[14px] text-terracotta sm:block">{t(lang, 'susDisagree')}</span>
                    {[1, 2, 3, 4, 5].map((value) => {
                      const on = answers[index] === value
                      return (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={on}
                          aria-label={`${index + 1}: ${value}`}
                          onClick={() => setAnswers((list) => list.map((old, i) => (i === index ? value : old)))}
                          className={`min-h-12 min-w-12 flex-1 rounded-xl border-2 text-[18px] font-bold sm:flex-none ${
                            on ? 'border-silk bg-turmeric text-ink' : 'border-zari bg-card text-ink'
                          }`}
                        >
                          {value}
                        </button>
                      )
                    })}
                    <span className="hidden w-28 text-[14px] text-terracotta sm:block">{t(lang, 'susAgree')}</span>
                  </div>
                </fieldset>
              </li>
            ))}
          </ol>

          {surveyError ? (
            <p role="alert" className="mt-4 rounded-2xl border-2 border-silk bg-blush px-4 py-3 text-[18px] font-bold text-silk">
              {surveyError}
            </p>
          ) : null}

          <button type="submit" className="mt-5 min-h-14 rounded-full bg-leaf px-8 py-3 text-[18px] font-bold text-white">
            {t(lang, 'susSave')}
          </button>
        </form>

        <p className="mt-4 text-[20px] font-bold text-silk" aria-live="polite">
          {lastScore !== null
            ? fill(t(lang, 'susThis'), { score: String(lastScore), label: susWord(lang, lastScore) })
            : avgSus !== null
              ? fill(t(lang, 'susAvg'), { score: avgSus.toFixed(1), n: String(scores.length), label: susWord(lang, avgSus) })
              : t(lang, 'susNone')}
        </p>
      </section>

      {/* CSV downloads */}
      <section className={`${panel} mt-5`}>
        <h2 className={h2}>{t(lang, 'exportTitle')}</h2>
        <p className="mt-2 text-[16px] text-ink">{t(lang, 'exportHelp')}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={exportChits}
            className="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-terracotta bg-card px-5 py-2 text-[18px] font-bold text-terracotta"
          >
            <Download className="h-5 w-5" aria-hidden="true" />
            {t(lang, 'exportChits')}
          </button>
          <button
            type="button"
            onClick={exportSus}
            className="inline-flex min-h-14 items-center gap-2 rounded-full border-2 border-terracotta bg-card px-5 py-2 text-[18px] font-bold text-terracotta"
          >
            <Download className="h-5 w-5" aria-hidden="true" />
            {t(lang, 'exportSus')}
          </button>
        </div>
      </section>
    </div>
  )
}
