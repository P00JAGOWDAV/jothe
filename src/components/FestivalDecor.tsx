import { motion, useReducedMotion } from 'motion/react'
import type { FestivalId, FestivalInfo } from '../lib/festivals.ts'

/** Renders the festival greeting pill or non-interactive seasonal decorations. */
export function FestivalDecor({
  festival,
  slot,
}: {
  festival: FestivalInfo | null
  slot: 'top' | 'banner' | 'bottom'
}) {
  if (!festival) return null

  if (slot === 'banner') {
    return (
      <div className="pointer-events-none mx-auto mt-1 mb-2 flex w-full max-w-5xl justify-center px-4">
        <p className="rounded-full border-2 border-zari bg-blush px-5 py-1.5 text-center text-[16px] font-bold text-silk shadow-xs">
          {festival.greeting}
        </p>
      </div>
    )
  }

  if (slot === 'bottom') {
    return festival.id === 'deepavali' ? <DeepavaliDiyas /> : null
  }

  return <TopFestivalArt id={festival.id} />
}

/** Draws top-edge festival motifs directly beneath the Ilkal border. */
function TopFestivalArt({ id }: { id: FestivalId }) {
  if (id === 'rajyotsava') return <RajyotsavaBunting />
  if (id === 'dasara') return <DasaraLights />
  if (id === 'sankranti') return <SankrantiKites />
  if (id === 'ugadi') return <UgadiThorana />
  return null
}

/** Red (#C8102E) and yellow (#F9D616) triangle bunting for Kannada Rajyotsava. */
function RajyotsavaBunting() {
  const flags = Array.from({ length: 24 }, (_, index) => index)
  return (
    <div className="pointer-events-none w-full overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 720 26" className="h-6 w-full" preserveAspectRatio="xMidYMin slice">
        <line x1="0" y1="2" x2="720" y2="2" stroke="#C9952B" strokeWidth="2" />
        {flags.map((index) => {
          const x = index * 30
          const fill = index % 2 === 0 ? '#C8102E' : '#F9D616'
          return <polygon key={index} points={`${x + 2},2 ${x + 28},2 ${x + 15},23`} fill={fill} />
        })}
      </svg>
    </div>
  )
}

/** Mango-leaf thorana with marigold dots for Ugadi. */
function UgadiThorana() {
  const leaves = Array.from({ length: 20 }, (_, index) => index)
  return (
    <div className="pointer-events-none w-full overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 720 30" className="h-7 w-full" preserveAspectRatio="xMidYMin slice">
        <path d="M0 3 Q360 10 720 3" fill="none" stroke="#C9952B" strokeWidth="2" />
        {leaves.map((index) => {
          const cx = index * 36 + 18
          return (
            <g key={index}>
              <path d={`M${cx} 4 Q${cx - 9} 16 ${cx} 27 Q${cx + 9} 16 ${cx} 4 Z`} fill="#2F6B4F" />
              <line x1={cx} y1="6" x2={cx} y2="25" stroke="#C9952B" strokeWidth="1" />
              <circle cx={cx + 18} cy="9" r="4.5" fill="#E9A93A" stroke="#9C4A2F" strokeWidth="1" />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/** Two to three colorful kites drifting gently near the top corners for Makara Sankranti. */
function SankrantiKites() {
  const reduced = useReducedMotion()

  return (
    <div className="pointer-events-none relative mx-auto h-10 w-full max-w-6xl overflow-hidden" aria-hidden="true">
      <motion.svg
        viewBox="0 0 64 64"
        className="absolute left-2 top-0.5 h-9 w-9 opacity-90 sm:left-6 sm:h-10 sm:w-10"
        animate={reduced ? undefined : { y: [0, -3, 0], rotate: [-6, -2, -6] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <polygon points="28,6 46,24 28,44 10,24" fill="#E9A93A" stroke="#7B1E3A" strokeWidth="2" />
        <line x1="28" y1="6" x2="28" y2="44" stroke="#7B1E3A" strokeWidth="1.4" />
        <line x1="10" y1="24" x2="46" y2="24" stroke="#7B1E3A" strokeWidth="1.4" />
        <polygon points="28,44 23,54 33,54" fill="#7B1E3A" />
      </motion.svg>

      <motion.svg
        viewBox="0 0 64 64"
        className="absolute right-2 top-0.5 h-9 w-9 opacity-90 sm:right-6 sm:h-10 sm:w-10"
        animate={reduced ? undefined : { y: [0, -3, 0], rotate: [8, 4, 8] }}
        transition={{ duration: 5, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <polygon points="34,6 52,24 34,44 16,24" fill="#2F6B4F" stroke="#C9952B" strokeWidth="2" />
        <line x1="34" y1="6" x2="34" y2="44" stroke="#FFFDF9" strokeWidth="1.4" />
        <line x1="16" y1="24" x2="52" y2="24" stroke="#FFFDF9" strokeWidth="1.4" />
        <polygon points="34,44 29,54 39,54" fill="#E9A93A" />
      </motion.svg>

      <motion.svg
        viewBox="0 0 56 56"
        className="absolute right-16 top-1 hidden h-8 w-8 opacity-85 md:block"
        animate={reduced ? undefined : { y: [0, 3, 0], rotate: [12, 16, 12] }}
        transition={{ duration: 4.2, delay: 1.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <polygon points="28,4 44,20 28,38 12,20" fill="#7B1E3A" stroke="#C9952B" strokeWidth="2" />
        <polygon points="28,38 24,47 32,47" fill="#E9A93A" />
      </motion.svg>
    </div>
  )
}

/** Twinkling yellow palace lights along the top and side page edges for Mysuru Dasara. */
function DasaraLights() {
  const reduced = useReducedMotion()
  const topBulbs = Array.from({ length: 24 }, (_, index) => index)
  const sideBulbs = Array.from({ length: 8 }, (_, index) => index)

  return (
    <div className="pointer-events-none" aria-hidden="true">
      <div className="w-full overflow-hidden">
        <svg viewBox="0 0 720 22" className="h-5 w-full" preserveAspectRatio="xMidYMin slice">
          <line x1="0" y1="3" x2="720" y2="3" stroke="#C9952B" strokeWidth="1.5" />
          {topBulbs.map((index) => (
            <motion.circle
              key={index}
              cx={index * 30 + 15}
              cy="11"
              r="4.5"
              fill={index % 2 === 0 ? '#F9D616' : '#E9A93A'}
              stroke="#9C4A2F"
              strokeWidth="1"
              animate={reduced ? undefined : { opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 1.8, delay: (index % 4) * 0.35, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </svg>
      </div>

      <div className="fixed inset-y-24 left-1.5 z-10 hidden flex-col justify-between sm:flex">
        {sideBulbs.map((index) => (
          <motion.span
            key={index}
            className="h-3 w-3 rounded-full border border-terracotta bg-turmeric"
            animate={reduced ? undefined : { opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.9, delay: (index % 3) * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="fixed inset-y-24 right-1.5 z-10 hidden flex-col justify-between sm:flex">
        {sideBulbs.map((index) => (
          <motion.span
            key={index}
            className="h-3 w-3 rounded-full border border-terracotta bg-turmeric"
            animate={reduced ? undefined : { opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.9, delay: ((index + 1) % 3) * 0.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </div>
  )
}

/** Row of terracotta diyas with flickering flames along the bottom for Deepavali. */
function DeepavaliDiyas() {
  const reduced = useReducedMotion()
  const diyas = Array.from({ length: 7 }, (_, index) => index)

  return (
    <div
      className="pointer-events-none mx-auto flex w-full max-w-4xl items-end justify-around px-4 pb-2 pt-3"
      aria-hidden="true"
    >
      {diyas.map((index) => (
        <svg key={index} viewBox="0 0 48 36" className="h-8 w-10">
          <motion.path
            d="M24 3 C29 10 29 16 24 18 C19 16 19 10 24 3 Z"
            fill="#E9A93A"
            style={{ transformOrigin: '24px 17px' }}
            animate={reduced ? undefined : { scaleY: [0.9, 1.12, 0.94, 1.08, 0.9], opacity: [0.85, 1, 0.9, 1, 0.85] }}
            transition={{ duration: 1.4, delay: index * 0.18, repeat: Infinity, ease: 'easeInOut' }}
          />
          <circle cx="24" cy="13" r="2.2" fill="#FFFDF9" />
          <path d="M8 19 Q24 23 40 19 Q36 31 24 32 Q12 31 8 19 Z" fill="#9C4A2F" stroke="#7B1E3A" strokeWidth="1.3" />
          <path d="M12 21 Q24 24 36 21" fill="none" stroke="#C9952B" strokeWidth="1.4" />
        </svg>
      ))}
    </div>
  )
}
