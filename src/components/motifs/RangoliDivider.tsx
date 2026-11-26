import { motion, useReducedMotion } from 'motion/react'

/** A symmetric dot-and-petal rangoli that draws itself when it scrolls into view. */
export function RangoliDivider({ className = 'mx-auto h-24 w-64' }: { className?: string }) {
  const reduced = useReducedMotion()

  // Each line starts invisible (pathLength 0) and draws to full length.
  const draw = {
    hidden: { pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0 },
    shown: (delay: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: { duration: reduced ? 0 : 1.4, delay: reduced ? 0 : delay, ease: 'easeInOut' as const },
    }),
  }

  return (
    <motion.svg
      viewBox="0 0 260 96"
      className={className}
      aria-hidden="true"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.6 }}
    >
      {/* Centre flower: four petals around a circle */}
      <motion.circle cx="130" cy="48" r="10" fill="none" stroke="#9C4A2F" strokeWidth="2" variants={draw} custom={0} />
      <motion.path d="M130 10 Q146 48 130 86 Q114 48 130 10Z" fill="none" stroke="#9C4A2F" strokeWidth="2" variants={draw} custom={0.2} />
      <motion.path d="M92 48 Q130 32 168 48 Q130 64 92 48Z" fill="none" stroke="#9C4A2F" strokeWidth="2" variants={draw} custom={0.4} />
      <motion.circle cx="130" cy="48" r="30" fill="none" stroke="#C9952B" strokeWidth="1.5" variants={draw} custom={0.6} />

      {/* Side vines that flow out to the left and right */}
      <motion.path d="M100 48 C80 30 60 66 40 48 C28 38 16 48 6 48" fill="none" stroke="#9C4A2F" strokeWidth="1.8" variants={draw} custom={0.9} />
      <motion.path d="M160 48 C180 30 200 66 220 48 C232 38 244 48 254 48" fill="none" stroke="#9C4A2F" strokeWidth="1.8" variants={draw} custom={0.9} />

      {/* Gold rangoli dots */}
      {[22, 52, 72, 188, 208, 238].map((x, i) => (
        <motion.circle
          key={x}
          cx={x}
          cy={i % 2 === 0 ? 34 : 62}
          r="3"
          fill="#C9952B"
          initial={{ scale: reduced ? 1 : 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: reduced ? 0 : 1.6 + i * 0.08 }}
        />
      ))}
    </motion.svg>
  )
}
