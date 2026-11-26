import { useEffect, type ReactNode } from 'react'
import { Bell, BellOff } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useSettings } from '../context/AppSettings.tsx'
import { headingClass, t, type CopyKey } from '../i18n.ts'
import { getActiveFestival } from '../lib/festivals.ts'
import { stopSpeaking } from '../lib/speak.ts'
import { FestivalDecor } from './FestivalDecor.tsx'
import { Logo } from './Logo.tsx'
import { IlkalBorder } from './motifs/IlkalBorder.tsx'

const NAV: Array<{ to: string; key: CopyKey; end?: boolean }> = [
  { to: '/', key: 'navDial', end: true },
  { to: '/write', key: 'navWrite' },
  { to: '/board', key: 'navBoard' },
  { to: '/impact', key: 'navImpact' },
  { to: '/about', key: 'navAbout' },
]

/** Styles a nav link, with an underline on the page you are on. */
function navClass(active: boolean) {
  return `inline-flex min-h-14 items-center rounded-xl px-3 text-[18px] font-bold focus-visible:outline-2 focus-visible:outline-zari focus-visible:outline-offset-4 ${active ? 'text-silk underline decoration-zari decoration-2 underline-offset-4' : 'text-terracotta'
    }`
}

/** Draws the Ilkal border, header, festival layer, page, and footer used on every screen. */
export function Layout() {
  const { lang, bigText, bellOn, setLang, setBigText, setBellOn } = useSettings()
  const location = useLocation()
  const festival = getActiveFestival(location.search)

  // Any tap or key press anywhere silences the guide voice straight away.
  // 'capture: true' runs this BEFORE the button's own click, so the button can then speak its new sentence.
  useEffect(() => {
    window.addEventListener('pointerdown', stopSpeaking, { capture: true })
    window.addEventListener('keydown', stopSpeaking, { capture: true })
    return () => {
      window.removeEventListener('pointerdown', stopSpeaking, { capture: true })
      window.removeEventListener('keydown', stopSpeaking, { capture: true })
    }
  }, [])

  return (
    <div
      className="relative flex min-h-svh flex-col overflow-x-hidden bg-jasmine text-ink"
      style={{ zoom: bigText ? 1.15 : 1 }}
    >
      <IlkalBorder />
      <FestivalDecor festival={festival} slot="top" />
      <header className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2">
        <NavLink
          to="/"
          className="inline-flex min-h-14 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-zari focus-visible:outline-offset-4"
          aria-label={t(lang, 'logoEn')}
        >
          <Logo />
        </NavLink>
        <nav aria-label={t(lang, 'navLabel')} className="flex flex-wrap">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => navClass(isActive)}>
              {t(lang, item.key)}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2" role="group" aria-label={t(lang, 'langGroup')}>
          <LangButton current={lang === 'en'} onClick={() => setLang('en')}>
            {t(lang, 'langEn')}
          </LangButton>
          <LangButton current={lang === 'kn'} onClick={() => setLang('kn')}>
            {t(lang, 'langKn')}
          </LangButton>
          <button
            type="button"
            aria-pressed={bigText}
            aria-label={t(lang, 'biggerLabel')}
            onClick={() => setBigText(!bigText)}
            className={`inline-flex min-h-14 min-w-14 items-center justify-center rounded-full border-2 px-3 text-[18px] font-bold ${bigText ? 'border-turmeric bg-turmeric text-ink' : 'border-zari bg-card text-silk'
              }`}
          >
            {t(lang, 'bigger')}
          </button>
          <button
            type="button"
            aria-pressed={bellOn}
            aria-label={t(lang, 'bellLabel')}
            title={t(lang, 'bellLabel')}
            onClick={() => setBellOn(!bellOn)}
            className={`inline-flex min-h-14 min-w-14 items-center justify-center rounded-full border-2 px-3 ${bellOn ? 'border-turmeric bg-turmeric text-ink' : 'border-zari bg-card text-silk'
              }`}
          >
            {bellOn ? <Bell className="h-5 w-5" aria-hidden="true" /> : <BellOff className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </header>
      <FestivalDecor festival={festival} slot="banner" />
      <main className="flex-1">
        <Outlet />
      </main>
      <FestivalDecor festival={festival} slot="bottom" />
      <footer className={`border-t-2 border-zari px-4 py-6 text-center text-[18px] ${headingClass(lang)}`}>
        <p className="font-body">
          {t(lang, 'footerBefore')}
          <a
            href="tel:14567"
            className="font-bold text-terracotta underline decoration-2 underline-offset-4"
          >
            {t(lang, 'footerPhone')}
          </a>
          {t(lang, 'footerAfter')}
        </p>
        <p className="mt-2 font-body">{t(lang, 'footerTeam')}</p>
      </footer>
    </div>
  )
}

/** One language button. The chosen language is filled with silk. */
function LangButton({
  current,
  onClick,
  children,
}: {
  current: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={current}
      onClick={onClick}
      className={`inline-flex min-h-14 items-center justify-center rounded-full border-2 px-4 text-[18px] font-bold ${current ? 'border-silk bg-silk text-white' : 'border-zari bg-card text-ink'
        }`}
    >
      {children}
    </button>
  )
}
