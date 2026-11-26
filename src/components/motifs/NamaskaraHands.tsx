import { motion, useReducedMotion } from 'motion/react'

/** Draws two palms pressed together in namaskara with blush cuffs and a gentle bow. */
export function NamaskaraHands() {
  const reduced = useReducedMotion()

  return (
    <motion.svg
      viewBox="0 0 96 104"
      className="h-24 w-22 shrink-0"
      aria-hidden="true"
      style={{ transformOrigin: '50% 92%' }}
      animate={reduced ? undefined : { rotate: [0, 0, 10, 0] }}
      transition={{ duration: 4.8, repeat: Infinity, times: [0, 0.55, 0.72, 0.92], ease: 'easeInOut' }}
    >
      {/* Left palm and upright fingers */}
      <path
        d="M34 76 L27 52 C24 41 26 24 34 15 C38 11 43 13 44 21 L48 45 L48 76 Z"
        fill="#FFFDF9"
        stroke="#7B1E3A"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right palm and upright fingers */}
      <path
        d="M62 76 L69 52 C72 41 70 24 62 15 C58 11 53 13 52 21 L48 45 L48 76 Z"
        fill="#FFFDF9"
        stroke="#7B1E3A"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Center seam where palms meet */}
      <line x1="48" y1="15" x2="48" y2="76" stroke="#7B1E3A" strokeWidth="2.6" strokeLinecap="round" />

      {/* Finger tips and creases for clarity */}
      <path d="M37 22 L42 38" stroke="#7B1E3A" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M59 22 L54 38" stroke="#7B1E3A" strokeWidth="1.8" strokeLinecap="round" />

      {/* Left thumb visible in front */}
      <path
        d="M36 66 C34 55 37 41 44 37 C47 36 48 39 48 44 L48 68"
        fill="#FFFDF9"
        stroke="#7B1E3A"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right thumb visible in front */}
      <path
        d="M60 66 C62 55 59 41 52 37 C49 36 48 39 48 44 L48 68"
        fill="#FFFDF9"
        stroke="#7B1E3A"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Blush sleeves at the wrists */}
      <path
        d="M24 96 L31 74 L47 76 L44 96 Z"
        fill="#F1D9D3"
        stroke="#7B1E3A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M72 96 L65 74 L49 76 L52 96 Z"
        fill="#F1D9D3"
        stroke="#7B1E3A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </motion.svg>
  )
}
