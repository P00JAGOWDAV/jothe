import { motion } from 'motion/react'

const BUDS = [22, 58, 94, 130, 166, 202, 238, 274, 310, 346]

/** Draws a string of jasmine buds and lets it sway across the top of the page. */
export function JasmineGarland() {
  return (
    <motion.div
      aria-hidden="true"
      className="overflow-hidden bg-jasmine"
      style={{ transformOrigin: 'top center' }}
      animate={{ rotate: [-0.7, 0.7, -0.7] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 390 56" className="h-14 w-full">
        <path
          d="M0 14 C 40 26, 80 2, 120 14 S 200 26, 240 14 S 320 2, 390 14"
          fill="none"
          stroke="#C9952B"
          strokeWidth="2"
        />
        {BUDS.map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={30} rx="12" ry="15" fill="#FFFDF9" stroke="#C9952B" strokeWidth="1.6" />
            <ellipse cx={x} cy={32} rx="4" ry="6" fill="#FBF4E9" />
            <circle cx={x} cy={18} r="3" fill="#E9A93A" />
          </g>
        ))}
      </svg>
    </motion.div>
  )
}
