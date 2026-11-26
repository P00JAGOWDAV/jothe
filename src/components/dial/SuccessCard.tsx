import { motion } from 'motion/react'
import { areaLabel, headingClass, keyLabel, t } from '../../i18n.ts'
import { useSettings } from '../../context/AppSettings.tsx'
import type { Chit } from '../../types.ts'
import { HelpIcon } from '../HelpIcon.tsx'

/** Shows the newly posted chit landing on a mini board after sending. */
export function SuccessCard({ chit, onDone }: { chit: Chit; onDone: () => void }) {
  const { lang } = useSettings()
  const chitNumber = `#${String(chit.number).padStart(3, '0')}`

  return (
    <section className="rounded-3xl border-2 border-zari bg-stone px-5 py-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 120, scale: 0.9, rotate: 4 }}
        animate={{ opacity: 1, y: 0, scale: 1, rotate: -1.5 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        className="mx-auto max-w-xs rounded-2xl border-2 border-zari bg-blush px-5 pb-5 pt-3 text-left shadow-sm"
      >
        <div className="mx-auto mb-3 h-3 w-20 rounded-sm bg-zari/70" aria-hidden="true" />
        <div className="flex items-center justify-between text-[18px] font-bold text-silk">
          <span>{chitNumber}</span>
          <HelpIcon name={chit.help_type} className="h-6 w-6 text-terracotta" />
        </div>
        <p className={`mt-2 text-[22px] leading-snug font-medium text-ink ${headingClass(lang)}`}>
          {keyLabel(lang, chit.help_type)}
        </p>
        <p className="mt-1 text-[18px] text-ink">
          {chit.elder_name} · {areaLabel(lang, chit.area)}
        </p>
      </motion.div>

      <h1 className={`mt-7 text-[26px] leading-snug font-medium text-silk ${headingClass(lang)}`}>
        {t(lang, 'success')}
      </h1>

      <button
        type="button"
        onClick={onDone}
        className="mt-6 inline-flex min-h-14 items-center justify-center rounded-full bg-silk px-8 py-3 text-[18px] font-bold text-white"
      >
        {t(lang, 'backKeypad')}
      </button>
    </section>
  )
}

