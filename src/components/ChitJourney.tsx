import { Hand, Heart, PenLine } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useSettings } from '../context/AppSettings.tsx'
import { t } from '../i18n.ts'

/** Small three-step card showing how a chit travels from elder to helper and back. */
export function ChitJourney() {
  const { lang } = useSettings()
  const reduced = useReducedMotion()

  const steps = [
    { icon: PenLine, label: t(lang, 'journeyWrite') },
    { icon: Hand, label: t(lang, 'journeyPickup') },
    { icon: Heart, label: t(lang, 'journeyDone') },
  ]

  return (
    <section
      aria-label={t(lang, 'journeyCaption')}
      className="mx-auto w-full max-w-sm rounded-2xl border-2 border-stone bg-card px-4 py-3 text-center shadow-xs"
    >
      <p className="text-[16px] font-bold text-terracotta">{t(lang, 'journeyCaption')}</p>

      <div className="relative mt-2.5 grid grid-cols-3 items-start gap-2">
        {/* Dotted zari line connecting step 1 to step 3 */}
        <div
          className="pointer-events-none absolute left-[16%] right-[16%] top-5 z-0 border-t-2 border-dotted border-zari"
          aria-hidden="true"
        />

        {/* Traveling dot along the dotted zari line every 4 s */}
        {!reduced ? (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute top-[15px] z-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-silk ring-2 ring-card"
            animate={{ left: ['16%', '50%', '84%', '84%'], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 4, times: [0, 0.42, 0.85, 1], repeat: Infinity, ease: 'easeInOut' }}
          />
        ) : null}

        {steps.map((step) => {
          const Icon = step.icon
          return (
            <div key={step.label} className="relative z-10 flex flex-col items-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-zari bg-jasmine text-silk">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="mt-1 text-[14px] leading-tight font-bold text-ink">{step.label}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

