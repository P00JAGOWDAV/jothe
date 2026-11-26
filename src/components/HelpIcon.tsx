import {
  Footprints,
  Mail,
  MessageCircle,
  Mic,
  Pill,
  ReceiptIndianRupee,
  ShoppingBasket,
  Smartphone,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react'
import type { HelpType } from '../types.ts'

const icons: Record<HelpType, LucideIcon> = {
  bill: ReceiptIndianRupee,
  doctor: Stethoscope,
  medicine: Pill,
  phone: Smartphone,
  read: Mail,
  errand: ShoppingBasket,
  chat: MessageCircle,
  escort: Footprints,
  speak: Mic,
}

/** Shows the picture that matches one kind of help. */
export function HelpIcon({ name, className }: { name: HelpType; className?: string }) {
  const Icon = icons[name]
  return <Icon className={className} aria-hidden="true" />
}
