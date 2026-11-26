import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { GREETING_KEYS, t } from '../i18n.ts'

/** Fades between ನಮಸ್ಕಾರ, Namaskara, and Welcome. */
export function Greeting() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % GREETING_KEYS.length)
    }, 2500)
    return () => window.clearInterval(timer)
  }, [])

  const phrase = t('en', GREETING_KEYS[index] ?? 'greet1')
  const kannada = index === 0

  return (
    <div className="relative min-h-16 min-w-40">
      <AnimatePresence mode="wait">
        <motion.h1
          key={phrase}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
          className={`text-[40px] leading-tight font-medium text-silk ${kannada ? 'font-kannada' : 'font-heading'}`}
        >
          {phrase}
        </motion.h1>
      </AnimatePresence>
    </div>
  )
}
