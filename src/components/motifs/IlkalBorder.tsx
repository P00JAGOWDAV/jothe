import { useReducedMotion } from 'motion/react'

/** Draws a repeating Ilkal-inspired maroon, zari, and turmeric diamond border at the top of the page. */
export function IlkalBorder() {
  const reduced = useReducedMotion()

  return (
    <svg className="block h-[22px] w-full shrink-0 bg-silk" aria-hidden="true">
      <defs>
        <pattern id="ilkal-diamonds" width="22" height="22" patternUnits="userSpaceOnUse">
          <polygon
            points="11,6 16,11 11,16 6,11"
            fill="#E9A93A"
            className={reduced ? undefined : 'ilkal-shimmer'}
          />
        </pattern>
      </defs>
      <rect width="100%" height="22" fill="#7B1E3A" />
      <rect y="2" width="100%" height="1.5" fill="#C9952B" />
      <rect width="100%" height="22" fill="url(#ilkal-diamonds)" />
      <rect y="18" width="100%" height="3" fill="#C9952B" />
    </svg>
  )
}
