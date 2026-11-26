import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChannapatnaTop } from './motifs/ChannapatnaTop.tsx'

const PARTICLES = [
  { kind: 'petal', x: -34, peakY: -28, endY: 16, rot: -40 },
  { kind: 'dot-turmeric', x: -22, peakY: -38, endY: 12, rot: 25 },
  { kind: 'petal', x: -10, peakY: -44, endY: 14, rot: 35 },
  { kind: 'dot-silk', x: 4, peakY: -42, endY: 18, rot: -20 },
  { kind: 'petal', x: 18, peakY: -36, endY: 10, rot: 50 },
  { kind: 'dot-turmeric', x: 30, peakY: -26, endY: 16, rot: -35 },
  { kind: 'petal', x: -28, peakY: -18, endY: 22, rot: -65 },
  { kind: 'dot-silk', x: 12, peakY: -24, endY: 24, rot: 45 },
  { kind: 'petal', x: 26, peakY: -16, endY: 22, rot: 65 },
] as const

/** Interactive Channapatna spinning-top button with a petal burst and thank-you pop-up. */
export function ChannapatnaToy() {
  const reduced = useReducedMotion()
  const [fast, setFast] = useState(false)
  const [showThanks, setShowThanks] = useState(false)
  const [burstId, setBurstId] = useState(0)
  const spinTimerRef = useRef<number | null>(null)
  const thanksTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (spinTimerRef.current) window.clearTimeout(spinTimerRef.current)
      if (thanksTimerRef.current) window.clearTimeout(thanksTimerRef.current)
    }
  }, [])

  /** Spins the top quickly, bursts petals, and shows a brief thank-you message. */
  function handleClick() {
    if (spinTimerRef.current) window.clearTimeout(spinTimerRef.current)
    if (thanksTimerRef.current) window.clearTimeout(thanksTimerRef.current)

    if (!reduced) {
      setFast(true)
      setBurstId((id) => id + 1)
      spinTimerRef.current = window.setTimeout(() => setFast(false), 1000)
    }

    setShowThanks(true)
    thanksTimerRef.current = window.setTimeout(() => setShowThanks(false), 2000)
  }

  return (
    <div className="relative flex flex-col items-center">
      <AnimatePresence>
        {showThanks ? (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-zari bg-card px-3 py-0.5 font-hand text-[20px] font-bold text-silk shadow-xs"
          >
            ಧನ್ಯವಾದ! · Thank you!
          </motion.p>
        ) : null}
      </AnimatePresence>

      {/* Jasmine petals and turmeric/silk dots bursting out and falling on click */}
      {!reduced && burstId > 0 ? (
        <div key={burstId} className="pointer-events-none absolute left-1/2 top-1/2 z-20" aria-hidden="true">
          {PARTICLES.map((particle, index) => {
            const colorClass =
              particle.kind === 'petal'
                ? 'h-2.5 w-1.5 rounded-full border border-zari bg-card'
                : particle.kind === 'dot-turmeric'
                  ? 'h-2 w-2 rounded-full bg-turmeric'
                  : 'h-2 w-2 rounded-full bg-silk'

            return (
              <motion.span
                key={index}
                className={`absolute block ${colorClass}`}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.6, rotate: 0 }}
                animate={{
                  x: particle.x,
                  y: [0, particle.peakY, particle.endY],
                  opacity: [1, 1, 0],
                  scale: [0.7, 1.1, 0.85],
                  rotate: particle.rot,
                }}
                transition={{ duration: 1.15, ease: 'easeOut' }}
              />
            )
          })}
        </div>
      ) : null}

      <button
        type="button"
        aria-label="Channapatna toy"
        onClick={handleClick}
        className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-zari/60 bg-card/90 shadow-xs transition-transform active:scale-95"
      >
        <ChannapatnaTop className="h-12 w-12" fast={fast} />
      </button>
    </div>
  )
}

