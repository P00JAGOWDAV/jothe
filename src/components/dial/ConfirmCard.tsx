import { Check, X } from 'lucide-react'
import { fill, headingClass, keyLabel, t } from '../../i18n.ts'
import { useSettings } from '../../context/AppSettings.tsx'
import type { HelpType } from '../../types.ts'
import { HelpIcon } from '../HelpIcon.tsx'

/** Asks the elder to send this kind of help, or go back to the keys. */
export function ConfirmCard({
  digit,
  helpType,
  saving,
  onSend,
  onBack,
}: {
  digit: string
  helpType: HelpType
  saving: boolean
  onSend: () => void
  onBack: () => void
}) {
  const { lang } = useSettings()
  const label = keyLabel(lang, helpType)
  const sentence = fill(t(lang, 'pressed'), { digit, label })

  return (
    <section className="rounded-3xl border-2 border-zari bg-card px-5 py-8 text-center">
      <HelpIcon name={helpType} className="mx-auto h-16 w-16 text-terracotta" />
      <h1 className={`mt-4 text-[32px] leading-tight font-medium text-silk ${headingClass(lang)}`}>{sentence}</h1>
      <div className="mt-8 flex items-start justify-center gap-8">
        <RoundAction color="bg-leaf text-white" label={t(lang, 'send')} disabled={saving} onClick={onSend}>
          <Check className="h-8 w-8" aria-hidden="true" />
        </RoundAction>
        <RoundAction color="bg-silk text-white" label={t(lang, 'back')} disabled={saving} onClick={onBack}>
          <X className="h-8 w-8" aria-hidden="true" />
        </RoundAction>
      </div>
    </section>
  )
}

/** A round 88px send or back button with its word underneath the icon. */
function RoundAction({
  color,
  label,
  disabled,
  onClick,
  children,
}: {
  color: string
  label: string
  disabled: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex h-[88px] w-[88px] flex-col items-center justify-center rounded-full text-[18px] leading-none font-bold disabled:opacity-60 ${color}`}
    >
      {children}
      <span className="mt-1">{label}</span>
    </button>
  )
}
