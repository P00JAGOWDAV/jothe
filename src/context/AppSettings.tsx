import { useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createContext } from 'react'
import type { Lang } from '../i18n.ts'

const SETTINGS_KEY = 'jothe-settings'

interface Settings {
  lang: Lang
  bigText: boolean
  setLang: (lang: Lang) => void
  setBigText: (big: boolean) => void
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

/** Shares the language and the bigger-text switch with every screen. */
export function AppSettingsProvider({ children }: { children: ReactNode }) {
  const saved = readSaved()
  const [lang, setLangState] = useState<Lang>(saved.lang)
  const [bigText, setBigTextState] = useState(saved.bigText)

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ lang, bigText }))
    document.documentElement.lang = lang === 'kn' ? 'kn' : 'en'
  }, [lang, bigText])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
  }, [])

  const setBigText = useCallback((next: boolean) => {
    setBigTextState(next)
  }, [])

  const value = useMemo(
    () => ({ lang, bigText, setLang, setBigText }),
    [lang, bigText, setLang, setBigText],
  )

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

/** Reads the language and bigger-text choices. */
export function useSettings() {
  const settings = useContext(SettingsContext)
  if (!settings) throw new Error('useSettings must be used inside AppSettingsProvider')
  return settings
}
