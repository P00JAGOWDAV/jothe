import { motion, useReducedMotion } from 'motion/react'

const RANGOLI_DOTS = [
  { cx: 14, cy: 11 },
  { cx: 118, cy: 11 },
  { cx: 9, cy: 24 },
  { cx: 123, cy: 24 },
  { cx: 20, cy: 38 },
  { cx: 112, cy: 38 },
]

/** Draws "Jothe" and "ಜೊತೆ" one at a time in the same spot with a rangoli stroke-and-fill loop. */
export function Logo() {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <svg viewBox="0 0 132 44" className="h-11 w-[132px]" role="img" aria-label="Jothe">
        <text
          x="66"
          y="32"
          textAnchor="middle"
          fill="#7B1E3A"
          fontSize="32"
          fontWeight="700"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Jothe
        </text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 132 44" className="h-11 w-[132px]" role="img" aria-label="Jothe">
      <motion.text
        x="66"
        y="32"
        textAnchor="middle"
        fill="#7B1E3A"
        stroke="#7B1E3A"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="280"
        fontSize="32"
        fontWeight="700"
        style={{ fontFamily: 'var(--font-heading)' }}
        animate={{
          strokeDashoffset: [280, 0, 0, 0, 0, 280, 280],
          fillOpacity: [0, 0, 1, 1, 0, 0, 0],
          opacity: [1, 1, 1, 1, 0, 0, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          times: [0, 0.16, 0.2, 0.42, 0.48, 0.49, 1],
          ease: 'easeInOut',
        }}
      >
        Jothe
      </motion.text>

      <motion.text
        x="66"
        y="32"
        textAnchor="middle"
        fill="#7B1E3A"
        stroke="#7B1E3A"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="320"
        fontSize="28"
        fontWeight="700"
        style={{ fontFamily: 'var(--font-kannada)' }}
        animate={{
          strokeDashoffset: [320, 320, 0, 0, 0, 0, 320],
          fillOpacity: [0, 0, 0, 1, 1, 0, 0],
          opacity: [0, 0, 1, 1, 1, 0, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          times: [0, 0.49, 0.5, 0.66, 0.7, 0.92, 0.98],
          ease: 'easeInOut',
        }}
      >
        ಜೊತೆ
      </motion.text>

      {RANGOLI_DOTS.map((dot, index) => (
        <motion.circle
          key={`${dot.cx}-${dot.cy}`}
          cx={dot.cx}
          cy={dot.cy}
          r="2.3"
          fill="#C9952B"
          style={{ transformOrigin: `${dot.cx}px ${dot.cy}px` }}
          animate={{
            scale: [0, 0, 1.3, 1, 0, 0, 0, 1.3, 1, 0, 0],
            opacity: [0, 0, 1, 1, 0, 0, 0, 1, 1, 0, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            delay: index * 0.03,
            times: [0, 0.19, 0.23, 0.41, 0.47, 0.5, 0.69, 0.73, 0.91, 0.97, 1],
            ease: 'easeOut',
          }}
        />
      ))}
    </svg>
  )
}

