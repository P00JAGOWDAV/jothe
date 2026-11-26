/** A strip of washi tape that "holds" a chit on the board. Two Karnataka patterns. */
export function WashiTape({ variant = 'ilkal' }: { variant?: 'ilkal' | 'kasuti' }) {
  return (
    <svg
      viewBox="0 0 96 22"
      className="absolute -top-3 left-1/2 h-[22px] w-24 -translate-x-1/2 rotate-[-3deg] opacity-90"
      aria-hidden="true"
    >
      {variant === 'ilkal' ? (
        <>
          {/* Ilkal saree border: silk band with zari stripes */}
          <rect width="96" height="22" fill="#7B1E3A" />
          <rect y="3" width="96" height="2" fill="#C9952B" />
          <rect y="16" width="96" height="3" fill="#C9952B" />
          {Array.from({ length: 8 }, (_, i) => (
            <polygon key={i} points={`${6 + i * 12},10.5 ${9 + i * 12},7.5 ${12 + i * 12},10.5 ${9 + i * 12},13.5`} fill="#E9A93A" />
          ))}
        </>
      ) : (
        <>
          {/* Kasuti embroidery: rows of tiny cross-stitches with zari dots, like hand embroidery */}
          <rect width="96" height="22" fill="#FBF4E9" stroke="#C9952B" strokeWidth="1" />
          {Array.from({ length: 11 }, (_, i) => {
            const x = 5 + i * 8
            return (
              <g key={i}>
                <path d={`M${x} 6.5 l3 3 M${x + 3} 6.5 l-3 3`} stroke="#9C4A2F" strokeWidth="1.1" strokeLinecap="round" />
                <path d={`M${x} 12.5 l3 3 M${x + 3} 12.5 l-3 3`} stroke="#7B1E3A" strokeWidth="1.1" strokeLinecap="round" />
                <circle cx={x + 5.5} cy="11" r="0.9" fill="#C9952B" />
              </g>
            )
          })}
        </>
      )}
    </svg>
  )
}
