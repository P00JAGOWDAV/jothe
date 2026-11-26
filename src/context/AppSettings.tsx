import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Lang } from '../i18n.ts'

const SETTINGS_KEY = 'jothe-settings'
const BELL_KEY = 'jothe-bell'

interface Settings {
  lang: Lang
  bigText: boolean
  bellOn: boolean
  setLang: (lang: Lang) => void
  setBigText: (big: boolean) => void
  setBellOn: (on: boolean) => void
}

const SettingsContext = createContext<Settings | null>(null)

/** Reads language and text size saved on this phone. */
function readSaved(): { lang: Lang; bigText: boolean } {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    if (!raw) return { lang: 'en', bigText: false }
    const data = JSON.parse(raw) as { lang?: string; bigText?: boolean }
    return {
      lang: data.lang === 'kn' ? 'kn' : 'en',
      bigText: Boolean(data.bigText),
    }
  } catch {
    return { lang: 'en', bigText: false }
  }
}

/** Reads the saved temple-bell chime switch (OFF by default). */
function readBell(): boolean {
  try {
    return localStorage.getItem(BELL_KEY) === 'true'
  } catch {
    return false
  }
}

/** Shares the language, bigger-text, and temple-bell switches with every screen. */
export function AppSettingsProvider({ children }: { children: ReactNode }) {
  const saved = readSaved()
  const [lang, setLangState] = useState<Lang>(saved.lang)
  const [bigText, setBigTextState] = useState(saved.bigText)
  const [bellOn, setBellOnState] = useState<boolean>(readBell)

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ lang, bigText }))
    document.documentElement.lang = lang === 'kn' ? 'kn' : 'en'
  }, [lang, bigText])

  useEffect(() => {
    localStorage.setItem(BELL_KEY, bellOn ? 'true' : 'false')
  }, [bellOn])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
  }, [])

  const setBigText = useCallback((next: boolean) => {
    setBigTextState(next)
  }, [])

  const setBellOn = useCallback((next: boolean) => {
    setBellOnState(next)
  }, [])

  const value = useMemo(
    () => ({ lang, bigText, bellOn, setLang, setBigText, setBellOn }),
    [lang, bigText, bellOn, setLang, setBigText, setBellOn],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

/** Reads the language, bigger-text, and temple-bell choices. */
export function useSettings() {
  const settings = useContext(SettingsContext)
  if (!settings) throw new Error('useSettings must be used inside AppSettingsProvider')
  return settings
}
