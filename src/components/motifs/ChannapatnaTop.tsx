import { motion, useReducedMotion } from 'motion/react'

/** Channapatna wooden spinning top painted in turmeric, silk, and leaf stripes. */
export function ChannapatnaTop({
  className = 'h-12 w-12',
  fast = false,
}: {
  className?: string
  fast?: boolean
}) {
  const reduced = useReducedMotion()

  return (
    <motion.svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      style={{ transformOrigin: '50% 53%' }}
      animate={reduced ? undefined : { rotate: 360 }}
      transition={{ duration: fast ? 0.24 : 4.2, repeat: Infinity, ease: 'linear' }}
    >
      {/* Wooden top peg */}
      <rect x="29" y="6" width="6" height="10" rx="3" fill="#9C4A2F" stroke="#2B1B17" strokeWidth="1.4" />

      {/* Top body clipped inside spinning-top silhouette for crisp lacquer stripes */}
      <defs>
        <clipPath id="channapatna-body">
          <path d="M12 26 C12 18 22 15 32 15 C42 15 52 18 52 26 C52 38 41 48 32 52 C23 48 12 38 12 26 Z" />
        </clipPath>
      </defs>

      <g clipPath="url(#channapatna-body)">
        <rect x="10" y="14" width="44" height="8" fill="#E9A93A" />
        <rect x="10" y="22" width="44" height="8" fill="#7B1E3A" />
        <rect x="10" y="30" width="44" height="8" fill="#2F6B4F" />
        <rect x="10" y="38" width="44" height="7" fill="#E9A93A" />
        <rect x="10" y="45" width="44" height="8" fill="#7B1E3A" />
        <line x1="10" y1="22" x2="54" y2="22" stroke="#C9952B" strokeWidth="1.4" />
        <line x1="10" y1="30" x2="54" y2="30" stroke="#C9952B" strokeWidth="1.4" />
        <line x1="10" y1="38" x2="54" y2="38" stroke="#C9952B" strokeWidth="1.4" />
      </g>

      {/* Body outline and zari spin tip */}
      <path
        d="M12 26 C12 18 22 15 32 15 C42 15 52 18 52 26 C52 38 41 48 32 52 C23 48 12 38 12 26 Z"
        fill="none"
        stroke="#2B1B17"
        strokeWidth="1.6"
      />
      <polygon points="29,51 35,51 32,59" fill="#C9952B" stroke="#2B1B17" strokeWidth="1.2" />
    </motion.svg>
  )
}

