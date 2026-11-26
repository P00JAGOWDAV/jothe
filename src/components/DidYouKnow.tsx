import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useSettings } from '../context/AppSettings.tsx'
import { FACT_KEYS, t } from '../i18n.ts'

/** Tilted white Pinterest card with Ilkal washi tape rotating elder-care facts every 6 s. */
export function DidYouKnow() {
  const { lang } = useSettings()
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % FACT_KEYS.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [])

  const key = FACT_KEYS[index] ?? 'fact1'
  const fact = t(lang, key)

  return (
    <motion.aside
      aria-live="polite"
      className="relative mx-auto w-full max-w-[270px] rounded-2xl border-2 border-zari/70 bg-card px-4 pb-4 pt-5 text-center shadow-sm"
      style={{ rotate: 2 }}
      animate={reduced ? undefined : { y: [0, -4, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Ilkal washi tape on top */}
      <svg
        viewBox="0 0 96 14"
        className="mx-auto -mt-8 mb-2 h-3.5 w-24 rounded-xs shadow-2xs"
        aria-hidden="true"
      >
        <rect width="96" height="14" fill="#7B1E3A" />
        <rect y="2" width="96" height="1.5" fill="#C9952B" />
        <rect y="10.5" width="96" height="2" fill="#C9952B" />
        <line x1="12" y1="0" x2="12" y2="14" stroke="#C9952B" strokeWidth="1.5" />
        <line x1="36" y1="0" x2="36" y2="14" stroke="#C9952B" strokeWidth="1.5" />
        <line x1="60" y1="0" x2="60" y2="14" stroke="#C9952B" strokeWidth="1.5" />
        <line x1="84" y1="0" x2="84" y2="14" stroke="#C9952B" strokeWidth="1.5" />
      </svg>

      <p className="text-[16px] font-bold text-terracotta">
        {t(lang, 'didYouKnow')}
      </p>

      <div className="mt-1.5 flex min-h-16 items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={`${lang}-${key}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className={`text-ink ${lang === 'kn' ? 'font-hand text-[18px] leading-snug' : 'font-hand text-[22px] leading-tight'}`}
          >
            {fact}
          </motion.p>
        </AnimatePresence>
      </div>
    </motion.aside>
  )
}

