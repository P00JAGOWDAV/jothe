import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useSettings } from '../context/AppSettings.tsx'
import { QUOTE_KEYS, t } from '../i18n.ts'

/** Cycles warm elder-care quotes every 8 seconds with decorative zari dots. */
export function ElderQuote() {
  const { lang } = useSettings()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % QUOTE_KEYS.length)
    }, 8000)
    return () => window.clearInterval(timer)
  }, [])

  const key = QUOTE_KEYS[index] ?? 'quote1'
  const quote = t(lang, key)

  return (
    <div className="mx-auto max-w-sm px-2 py-2 text-center" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.p
          key={`${lang}-${key}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className={`flex items-center justify-center gap-2.5 text-ink ${
            lang === 'kn' ? 'font-hand text-[19px] leading-relaxed' : 'font-hand text-[24px] leading-snug'
          }`}
        >
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-zari" aria-hidden="true" />
          <span>{quote}</span>
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-zari" aria-hidden="true" />
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

