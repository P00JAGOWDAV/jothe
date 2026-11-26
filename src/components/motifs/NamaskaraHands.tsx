import { motion } from 'motion/react'

/** Draws folded hands and bows them gently every few seconds. */
export function NamaskaraHands() {
  return (
    <motion.svg
      viewBox="0 0 80 96"
      className="h-24 w-20 shrink-0 text-silk"
      aria-hidden="true"
      style={{ transformOrigin: '50% 100%' }}
      animate={{ rotate: [0, 0, 12, 0] }}
      transition={{ duration: 4.8, repeat: Infinity, times: [0, 0.55, 0.72, 0.92], ease: 'easeInOut' }}
    >
      <path d="M40 88 V34" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M40 40 C30 18 18 26 24 50 C18 36 12 42 20 62"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 40 C50 18 62 26 56 50 C62 36 68 42 60 62"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 54 C34 76 46 76 52 54"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </motion.svg>
  )
}
