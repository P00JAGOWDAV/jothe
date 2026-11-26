import { motion } from 'motion/react'
import { keyLabel, t } from '../../i18n.ts'
import { useSettings } from '../../context/AppSettings.tsx'
import { DIAL_KEYS, type DialKey } from '../../lib/keys.ts'

/** The twelve big buttons an elder presses to ask for help. */
export function Keypad({ onPress }: { onPress: (key: DialKey) => void }) {
  const { lang } = useSettings()

  return (
    <div className="grid grid-cols-3 gap-3" role="group" aria-label={t(lang, 'subtitle')}>
      {DIAL_KEYS.map((dialKey) => (
        <KeyButton key={dialKey.digit} dialKey={dialKey} label={keyLabel(lang, dialKey.id)} onPress={onPress} />
      ))}
    </div>
  )
}

/** One keypad key. It shrinks slightly, then bounces back. */
function KeyButton({
  dialKey,
  label,
  onPress,
}: {
  dialKey: DialKey
  label: string
  onPress: (key: DialKey) => void
}) {
  const face =
    dialKey.id === 'speak'
      ? 'bg-turmeric text-ink'
      : dialKey.id === 'elderline'
        ? 'bg-blush text-ink'
        : dialKey.id === 'volunteer'
          ? 'bg-leaf text-white'
          : 'bg-card text-ink'
  const digitColor = dialKey.id === 'volunteer' ? 'text-white' : dialKey.id === 'speak' ? 'text-ink' : 'text-silk'
  const labelColor = dialKey.id === 'volunteer' ? 'text-white' : 'text-ink'

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 520, damping: 14 }}
      onClick={() => onPress(dialKey)}
      aria-label={`${dialKey.digit}. ${label}`}
      className={`flex min-h-[96px] flex-col items-center justify-center rounded-3xl border-2 border-zari px-1 py-2 ${face}`}
    >
      <span className={`font-body text-[44px] leading-none font-bold ${digitColor}`}>{dialKey.digit}</span>
      <span className={`mt-1 text-center text-[15px] leading-tight ${labelColor}`}>{label}</span>
    </motion.button>
  )
}
