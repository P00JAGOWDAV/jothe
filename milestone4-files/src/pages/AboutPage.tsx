import { Hand, Heart, PenLine, Phone, ShieldCheck, Siren, Users, Wallet } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { RangoliDivider } from '../components/motifs/RangoliDivider.tsx'
import { WashiTape } from '../components/motifs/WashiTape.tsx'
import { EldersIllustration, HelpersIllustration } from '../components/PeopleOfJothe.tsx'
import { useSettings } from '../context/AppSettings.tsx'
import { headingClass, t, type CopyKey } from '../i18n.ts'

// Team members, in the order the team chose. Names stay in English in both languages.
const TEAM: Array<{ name: string; role: CopyKey; does: CopyKey }> = [
  { name: 'Pooja V', role: 'roleLead', does: 'roleLeadDo' },
  { name: 'Lakshmi A', role: 'roleResearch', does: 'roleResearchDo' },
  { name: 'Nanditha', role: 'roleDesign', does: 'roleDesignDo' },
  { name: 'Monalika Rathore', role: 'roleField', does: 'roleFieldDo' },
]

const STEPS = [
  { icon: PenLine, text: 'aboutHow1' as CopyKey },
  { icon: Hand, text: 'aboutHow2' as CopyKey },
  { icon: Heart, text: 'aboutHow3' as CopyKey },
]

const SAFETY = [
  { icon: ShieldCheck, text: 'safety1' as CopyKey },
  { icon: Users, text: 'safety2' as CopyKey },
  { icon: Wallet, text: 'safety3' as CopyKey },
  { icon: Phone, text: 'safety4' as CopyKey },
  { icon: Siren, text: 'safety5' as CopyKey },
]

/** Fades a section up when it scrolls into view. */
function Reveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <motion.section
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border-2 border-zari bg-card p-6"
    >
      {children}
    </motion.section>
  )
}

/** Two-letter initials for the team badges, e.g. "Pooja V" → "PV". */
function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0] ?? '')
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

/** /about: why Jothe exists, how it works, safety rules and the team. */
export function AboutPage() {
  const { lang } = useSettings()
  const h2 = `text-[26px] leading-tight font-medium text-silk ${headingClass(lang)}`

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 pb-12 pt-2">
      {/* Opening: title, one line about Jothe, and the people illustrations */}
      <div className="text-center">
        <h1 className={`text-[34px] leading-tight font-medium text-silk ${headingClass(lang)}`}>{t(lang, 'pageAbout')}</h1>
        <p className="mx-auto mt-2 max-w-2xl text-[20px] text-ink">{t(lang, 'aboutLead')}</p>
        <div className="mx-auto mt-4 grid max-w-xl grid-cols-2 items-end gap-4 [&_svg]:h-auto [&_svg]:max-w-full">
          <EldersIllustration />
          <HelpersIllustration />
        </div>
      </div>

      <Reveal>
        <h2 className={h2}>{t(lang, 'aboutWhyTitle')}</h2>
        <div className="mt-3 space-y-3 text-[18px] leading-relaxed text-ink">
          <p>{t(lang, 'aboutWhy1')}</p>
          <p>{t(lang, 'aboutWhy2')}</p>
          <p className="font-bold text-terracotta">{t(lang, 'aboutWhy3')}</p>
        </div>
        <p className="mt-3 text-[15px] text-ink">
          Source:{' '}
          <a
            href="https://www.deccanherald.com/amp/story/india%2Fkarnataka%2Fbengaluru%2F88-seniors-offline-helpage-urges-action-3585484"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-terracotta underline underline-offset-4"
          >
            HelpAge India report, Deccan Herald (June 2025)
          </a>
        </p>
      </Reveal>

      <RangoliDivider className="mx-auto h-16 w-52" />

      <Reveal>
        <h2 className={h2}>{t(lang, 'aboutHowTitle')}</h2>
        <ol className="mt-4 grid gap-4 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.text} className="relative rounded-2xl bg-blush px-4 pb-4 pt-6">
              <WashiTape variant={index === 1 ? 'kasuti' : 'ilkal'} />
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-silk font-heading text-[20px] font-bold text-white">
                  {index + 1}
                </span>
                <step.icon className="h-7 w-7 text-terracotta" aria-hidden="true" />
              </div>
              <p className="mt-3 text-[18px] leading-snug text-ink">{t(lang, step.text)}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal>
        <h2 className={h2}>{t(lang, 'aboutSafetyTitle')}</h2>
        <ul className="mt-4 space-y-3">
          {SAFETY.map((item) => (
            <li key={item.text} className="flex items-start gap-3 text-[18px] leading-snug text-ink">
              <item.icon className="mt-0.5 h-6 w-6 shrink-0 text-leaf" aria-hidden="true" />
              <span>{t(lang, item.text)}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <RangoliDivider className="mx-auto h-16 w-52" />

      <Reveal>
        <h2 className={h2}>{t(lang, 'aboutTeamTitle')}</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {TEAM.map((member, index) => (
            <li
              key={member.name}
              style={{ rotate: `${index % 2 === 0 ? -1 : 1}deg` }}
              className="flex items-center gap-4 rounded-2xl border-2 border-stone bg-jasmine p-4"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-zari bg-silk font-heading text-[20px] font-bold text-white">
                {initials(member.name)}
              </span>
              <div>
                <p className="text-[20px] font-bold text-ink">{member.name}</p>
                <p className="text-[17px] font-bold text-terracotta">{t(lang, member.role)}</p>
                <p className="text-[16px] text-ink">{t(lang, member.does)}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-center text-[17px] font-bold text-silk">{t(lang, 'aboutCollege')}</p>
      </Reveal>
    </div>
  )
}
