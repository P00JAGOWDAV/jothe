import { Link } from 'react-router-dom'
import { headingClass, t, type CopyKey } from '../i18n.ts'
import { useSettings } from '../context/AppSettings.tsx'

/** Temporary screen for routes built in later milestones. */
export function PlaceholderPage({ titleKey }: { titleKey: CopyKey }) {
  const { lang } = useSettings()

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-8">
      <section className="rounded-3xl border-2 border-zari bg-card px-6 py-8 text-center">
        <h1 className={`text-[32px] leading-tight font-medium text-silk ${headingClass(lang)}`}>
          {t(lang, titleKey)}
        </h1>
        <p className="mt-3 text-[18px] text-ink">{t(lang, 'soon')}</p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-14 items-center justify-center rounded-full bg-silk px-7 py-3 text-[18px] font-bold text-white"
        >
          {t(lang, 'backKeypad')}
        </Link>
      </section>
    </div>
  )
}

