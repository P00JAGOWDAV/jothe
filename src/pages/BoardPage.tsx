import { useCallback, useEffect, useMemo, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { ChitCard } from '../components/ChitCard.tsx'
import { ChannapatnaTop } from '../components/motifs/ChannapatnaTop.tsx'
import { RangoliDivider } from '../components/motifs/RangoliDivider.tsx'
import { useSettings } from '../context/AppSettings.tsx'
import { areaLabel, headingClass, t, type CopyKey } from '../i18n.ts'
import { getChits, removeDemoChits, updateChit } from '../lib/api.ts'
import { playTempleBell } from '../lib/bell.ts'
import type { Chit, Status } from '../types.ts'

const HELPER_KEY = 'jothe-helper'

type StatusFilter = Status | 'all'

const STATUS_OPTIONS: Array<{ value: StatusFilter; key: CopyKey }> = [
  { value: 'open', key: 'statusOpen' },
  { value: 'accepted', key: 'statusAccepted' },
  { value: 'done', key: 'statusDone' },
  { value: 'all', key: 'statusAll' },
]

/** How many board columns fit: 1 on phones, 2 on tablets, 3 on laptops. Updates when the window is resized. */
function useColumnCount(): number {
  const pick = () => (window.matchMedia('(min-width: 1024px)').matches ? 3 : window.matchMedia('(min-width: 640px)').matches ? 2 : 1)
  const [count, setCount] = useState(pick)
  useEffect(() => {
    const onResize = () => setCount(pick())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return count
}

/** Reads the helper's name saved on this phone. */
function readHelperName(): string {
  try {
    return localStorage.getItem(HELPER_KEY) ?? ''
  } catch {
    return ''
  }
}

/** /board: the student helpers' Pinterest-style board of chits. */
export function BoardPage() {
  const { lang, bellOn } = useSettings()
  const [chits, setChits] = useState<Chit[]>([])
  const [loading, setLoading] = useState(true)
  const [loadFailed, setLoadFailed] = useState(false)
  const [helperName, setHelperName] = useState(readHelperName)
  const [areaFilter, setAreaFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('open')
  const [busyId, setBusyId] = useState<string | null>(null)
  const columnCount = useColumnCount()
  const [message, setMessage] = useState<string | null>(null)
  // Chits the helper just changed stay on screen, even if the filter would now hide them.
  const [touched, setTouched] = useState<Set<string>>(() => new Set())

  /** Loads every chit from storage. */
  const load = useCallback(async () => {
    setLoading(true)
    setLoadFailed(false)
    setTouched(new Set())
    try {
      setChits(await getChits())
    } catch {
      setLoadFailed(true)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  // Remember the helper's name for next time.
  useEffect(() => {
    try {
      localStorage.setItem(HELPER_KEY, helperName)
    } catch {
      // Not saved; the helper can type it again.
    }
  }, [helperName])

  // The list of areas comes from the chits themselves.
  const areas = useMemo(() => [...new Set(chits.map((chit) => chit.area))].sort(), [chits])

  const shown = chits.filter(
    (chit) =>
      (!areaFilter || chit.area === areaFilter) &&
      (statusFilter === 'all' || chit.status === statusFilter || touched.has(chit.id)),
  )
  const hasDemo = chits.some((chit) => chit.is_demo)

  // Pinterest layout: deal the chits into columns like cards (1st → col 1, 2nd → col 2, …),
  // so the newest chits sit across the top row.
  const columns: Chit[][] = Array.from({ length: columnCount }, () => [])
  shown.forEach((chit, index) => columns[index % columnCount]?.push(chit))

  /** Saves a change to one chit and puts the new copy on the board. */
  async function change(chit: Chit, changes: Partial<Chit>) {
    setBusyId(chit.id)
    setMessage(null)
    try {
      const saved = await updateChit(chit.id, changes)
      setChits((list) => list.map((item) => (item.id === saved.id ? saved : item)))
      setTouched((ids) => new Set(ids).add(saved.id))
      return true
    } catch {
      setMessage(t(lang, 'errSave'))
      return false
    } finally {
      setBusyId(null)
    }
  }

  /** "I'll do this": needs the helper's name first. */
  function take(chit: Chit) {
    const name = helperName.trim()
    if (!name) {
      setMessage(t(lang, 'needHelperName'))
      document.getElementById('helper-name')?.focus()
      return
    }
    void change(chit, { status: 'accepted', helper_name: name, accepted_at: new Date().toISOString() })
  }

  /** "Elder says it's done": closes the chit and rings the bell if it is on. */
  async function markDone(chit: Chit) {
    const ok = await change(chit, { status: 'done', done_at: new Date().toISOString() })
    if (ok && bellOn) playTempleBell()
  }

  /** "Can't go": puts the chit back on the board for someone else. */
  function drop(chit: Chit) {
    void change(chit, { status: 'open', helper_name: null, accepted_at: null })
  }

  /** Removes the six sample chits before a real field test. */
  async function clearDemo() {
    await removeDemoChits()
    await load()
  }

  const fieldClass = 'mt-1.5 min-h-14 w-full rounded-2xl border-2 border-zari bg-card px-4 py-3 text-[18px] text-ink'

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-2">
      <div className="text-center">
        <h1 className={`text-[32px] leading-tight font-medium text-silk ${headingClass(lang)}`}>{t(lang, 'pageBoard')}</h1>
        <p className="mt-1 text-[18px] text-terracotta">{t(lang, 'boardSubtitle')}</p>
      </div>

      {/* Filters */}
      <div className="mt-5 grid gap-4 rounded-3xl border-2 border-zari bg-jasmine p-4 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_auto] lg:items-end">
        <div>
          <label htmlFor="helper-name" className="block text-[18px] font-bold text-ink">
            {t(lang, 'helperName')}
          </label>
          <input
            id="helper-name"
            value={helperName}
            placeholder={t(lang, 'helperHint')}
            onChange={(e) => setHelperName(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="area-filter" className="block text-[18px] font-bold text-ink">
            {t(lang, 'area')}
          </label>
          <select id="area-filter" value={areaFilter} onChange={(e) => setAreaFilter(e.target.value)} className={fieldClass}>
            <option value="">{t(lang, 'allAreas')}</option>
            {areas.map((area) => (
              <option key={area} value={area}>
                {areaLabel(lang, area)}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="status-filter" className="block text-[18px] font-bold text-ink">
            {t(lang, 'show')}
          </label>
          <select
            id="status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className={fieldClass}
          >
            {STATUS_OPTIONS.map((item) => (
              <option key={item.value} value={item.value}>
                {t(lang, item.key)}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-terracotta bg-card px-5 py-2 text-[18px] font-bold text-terracotta"
        >
          <RefreshCw className="h-5 w-5" aria-hidden="true" />
          <span>{t(lang, 'refresh')}</span>
        </button>
      </div>

      {message ? (
        <p role="alert" className="mt-4 rounded-2xl border-2 border-silk bg-blush px-4 py-3 text-[18px] font-bold text-silk">
          {message}
        </p>
      ) : null}

      {hasDemo ? (
        <p className="mt-4 flex flex-wrap items-center gap-2 text-[16px] text-ink">
          <span>{t(lang, 'demoNote')}</span>
          <button
            type="button"
            onClick={() => void clearDemo()}
            className="min-h-11 rounded-full px-3 font-bold text-silk underline decoration-2 underline-offset-4"
          >
            {t(lang, 'removeDemo')}
          </button>
        </p>
      ) : null}

      {/* The board itself: stone "notice board" with Pinterest-style columns */}
      <section className="mt-5 rounded-3xl border-2 border-zari bg-stone px-4 pb-2 pt-8 sm:px-6">
        {loading ? (
          <div className="flex flex-col items-center gap-3 py-12 text-[18px] text-ink" role="status">
            <ChannapatnaTop className="h-16 w-16" />
            <span>{t(lang, 'loadingChits')}</span>
          </div>
        ) : loadFailed ? (
          <p role="alert" className="py-12 text-center text-[18px] font-bold text-silk">
            {t(lang, 'loadError')}
          </p>
        ) : shown.length === 0 ? (
          <div className="py-10 text-center">
            <RangoliDivider />
            <p className="mt-4 text-[20px] text-ink">{t(lang, 'emptyBoard')}</p>
          </div>
        ) : (
          <div className="flex items-start gap-6">
            {columns.map((column, columnIndex) => (
              <div key={columnIndex} className="min-w-0 flex-1">
                {column.map((chit, rowIndex) => (
                  <ChitCard
                    key={chit.id}
                    chit={chit}
                    index={rowIndex * columnCount + columnIndex}
                    busy={busyId === chit.id}
                    onTake={() => take(chit)}
                    onDone={() => void markDone(chit)}
                    onDrop={() => drop(chit)}
                    onThanks={(hearts) => void change(chit, { thanks: hearts })}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
