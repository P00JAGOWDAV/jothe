import { motion, useReducedMotion } from 'motion/react'
import { useSettings } from '../context/AppSettings.tsx'
import { t } from '../i18n.ts'

/** Soft organic blob and Hampi mandapa arch backdrop shared by both character scenes. */
function SceneBackdrop({ blobColor }: { blobColor: string }) {
  return (
    <g>
      {/* Haikei-style organic blob */}
      <path
        d="M46 144 C26 108 38 54 80 38 C126 20 182 32 200 74 C218 116 198 164 156 178 C114 192 64 178 46 144 Z"
        fill={blobColor}
      />
      {/* Thin Hampi stone mandapa arch on two pillars */}
      <g fill="none" stroke="#C8A27C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {/* Left and right pillars */}
        <line x1="34" y1="86" x2="34" y2="188" />
        <line x1="206" y1="86" x2="206" y2="188" />
        {/* Pillar capitals and stepped bases */}
        <path d="M27 86 H41 M29 92 H39 M27 188 H41 M29 183 H39" />
        <path d="M199 86 H213 M201 92 H211 M199 188 H213 M201 183 H211" />
        {/* Cusped mandapa arch and small kalasha finial */}
        <path d="M34 86 C34 52 56 36 80 33 Q98 20 120 16 Q142 20 160 33 C184 36 206 52 206 86" />
        <path d="M44 86 C46 58 64 44 86 41 Q102 30 120 26 Q138 30 154 41 C176 44 194 58 196 86" />
        <circle cx="120" cy="11" r="2.5" />
      </g>
      {/* Ground ellipse on the shared baseline */}
      <ellipse cx="120" cy="190" rx="92" ry="12" fill="#EBDCCB" />
    </g>
  )
}

/** Flat Pinterest-style SVG scene of an ajji and ajja for desktop sidebars. */
export function EldersIllustration() {
  const { lang } = useSettings()
  const reduced = useReducedMotion()

  return (
    <figure className="flex flex-col items-center text-center">
      <svg viewBox="0 0 240 212" className="h-52 w-60" aria-hidden="true">
        <SceneBackdrop blobColor="#F1D9D3" />

        <g transform="translate(10, 8)">
          {/* Ajji in silk-maroon saree with zari border */}
          <g>
            <path d="M40 180 L47 104 Q66 96 86 104 L93 180 Z" fill="#7B1E3A" />
            <rect x="41" y="172" width="51" height="5" rx="1" fill="#C9952B" />
            <path d="M48 106 L84 152 L89 144 L55 100 Z" fill="#C9952B" />
            <path d="M48 112 Q36 130 46 144" fill="none" stroke="#C88A65" strokeWidth="7" strokeLinecap="round" />
            <path d="M84 112 Q94 130 82 144" fill="none" stroke="#C88A65" strokeWidth="7" strokeLinecap="round" />
            <motion.g
              style={{ transformOrigin: '66px 96px' }}
              animate={reduced ? undefined : { rotate: [0, 4, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
            >
              <circle cx="46" cy="72" r="10" fill="#FFFDF9" stroke="#2B1B17" strokeWidth="1.6" />
              <circle cx="66" cy="76" r="18" fill="#C88A65" />
              <path d="M49 74 C50 58 82 58 83 74 C76 66 56 66 49 74 Z" fill="#FFFDF9" />
              <circle cx="67" cy="71" r="2" fill="#7B1E3A" />
              <circle cx="60" cy="77" r="4.5" fill="none" stroke="#2B1B17" strokeWidth="1.8" />
              <circle cx="73" cy="77" r="4.5" fill="none" stroke="#2B1B17" strokeWidth="1.8" />
              <line x1="64.5" y1="77" x2="68.5" y2="77" stroke="#2B1B17" strokeWidth="1.8" />
              <path d="M62 85 Q67 89 72 85" fill="none" stroke="#2B1B17" strokeWidth="1.8" strokeLinecap="round" />
            </motion.g>
          </g>

          {/* Ajja in blush kurta with walking stick */}
          <g>
            <rect x="132" y="144" width="16" height="36" rx="4" fill="#FFFDF9" stroke="#2B1B17" strokeWidth="1.4" />
            <rect x="150" y="144" width="16" height="36" rx="4" fill="#FFFDF9" stroke="#2B1B17" strokeWidth="1.4" />
            <path d="M126 102 Q149 95 172 102 L176 150 L122 150 Z" fill="#F1D9D3" stroke="#9C4A2F" strokeWidth="1.8" />
            <line x1="149" y1="100" x2="149" y2="125" stroke="#C9952B" strokeWidth="2" />
            <path d="M126 108 Q116 126 122 142" fill="none" stroke="#C88A65" strokeWidth="7" strokeLinecap="round" />
            <path d="M172 108 Q182 124 182 138" fill="none" stroke="#C88A65" strokeWidth="7" strokeLinecap="round" />
            <motion.g
              style={{ transformOrigin: '182px 136px' }}
              animate={reduced ? undefined : { rotate: [0, -6, 0, -5, 0] }}
              transition={{ duration: 4.6, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
            >
              <path
                d="M178 136 Q184 128 190 136 L190 183"
                fill="none"
                stroke="#9C4A2F"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
            </motion.g>
            <circle cx="149" cy="74" r="18" fill="#C88A65" />
            <path d="M132 70 C134 54 164 54 166 70 C158 63 140 63 132 70 Z" fill="#FFFDF9" />
            <circle cx="143" cy="75" r="1.8" fill="#2B1B17" />
            <circle cx="155" cy="75" r="1.8" fill="#2B1B17" />
            <path d="M142 82 Q149 79 156 82" fill="none" stroke="#FFFDF9" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M144 85 Q149 88 154 85" fill="none" stroke="#2B1B17" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        </g>
      </svg>
      <figcaption className={`-mt-1 text-[24px] text-terracotta ${lang === 'kn' ? 'font-kannada text-[20px]' : 'font-hand'}`}>
        {t(lang, 'eldersLabel')}
      </figcaption>
    </figure>
  )
}

/** Flat Pinterest-style SVG scene of two college student helpers for desktop sidebars. */
export function HelpersIllustration() {
  const { lang } = useSettings()
  const reduced = useReducedMotion()

  return (
    <figure className="flex flex-col items-center text-center">
      <svg viewBox="0 0 240 212" className="h-52 w-60" aria-hidden="true">
        <SceneBackdrop blobColor="#EBDCCB" />

        <g transform="translate(10, 8)">
          {/* Helper 1 in turmeric top */}
          <g>
            <rect x="52" y="142" width="14" height="39" rx="4" fill="#2B1B17" />
            <rect x="69" y="142" width="14" height="39" rx="4" fill="#2B1B17" />
            <path d="M46 100 Q67 93 88 100 L92 146 L42 146 Z" fill="#E9A93A" />
            <motion.path
              d="M46 106 Q29 90 28 72"
              fill="none"
              stroke="#C88A65"
              strokeWidth="7"
              strokeLinecap="round"
              style={{ transformOrigin: '46px 106px' }}
              animate={reduced ? undefined : { rotate: [0, 14, -6, 14, 0] }}
              transition={{ duration: 4.4, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
            />
            <path d="M88 106 Q97 124 91 138" fill="none" stroke="#C88A65" strokeWidth="7" strokeLinecap="round" />
            <circle cx="67" cy="72" r="17" fill="#C88A65" />
            <path d="M49 74 C49 52 85 52 85 74 C78 62 56 62 49 74 Z" fill="#2B1B17" />
            <path d="M48 72 L45 96 L54 92 Z" fill="#2B1B17" />
            <circle cx="61" cy="73" r="1.8" fill="#2B1B17" />
            <circle cx="73" cy="73" r="1.8" fill="#2B1B17" />
            <path d="M62 81 Q67 85 72 81" fill="none" stroke="#2B1B17" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* Helper 2 in leaf green top with backpack */}
          <g>
            <rect x="163" y="101" width="20" height="36" rx="7" fill="#9C4A2F" />
            <rect x="166" y="114" width="14" height="4" rx="2" fill="#C9952B" />
            <rect x="132" y="142" width="14" height="39" rx="4" fill="#2B1B17" />
            <rect x="149" y="142" width="14" height="39" rx="4" fill="#2B1B17" />
            <path d="M126 100 Q147 93 168 100 L170 146 L124 146 Z" fill="#2F6B4F" />
            <line x1="136" y1="99" x2="136" y2="132" stroke="#C9952B" strokeWidth="3" strokeLinecap="round" />
            <line x1="158" y1="99" x2="158" y2="132" stroke="#C9952B" strokeWidth="3" strokeLinecap="round" />
            <path d="M126 106 Q117 124 124 138" fill="none" stroke="#B67856" strokeWidth="7" strokeLinecap="round" />
            <motion.path
              d="M168 106 Q185 90 186 72"
              fill="none"
              stroke="#B67856"
              strokeWidth="7"
              strokeLinecap="round"
              style={{ transformOrigin: '168px 106px' }}
              animate={reduced ? undefined : { rotate: [0, -14, 6, -14, 0] }}
              transition={{ duration: 4.4, delay: 2.2, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
            />
            <circle cx="147" cy="72" r="17" fill="#B67856" />
            <path d="M130 69 C132 51 163 51 164 69 C155 60 139 60 130 69 Z" fill="#2B1B17" />
            <circle cx="141" cy="73" r="1.8" fill="#2B1B17" />
            <circle cx="153" cy="73" r="1.8" fill="#2B1B17" />
            <path d="M142 81 Q147 85 152 81" fill="none" stroke="#2B1B17" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </g>
      </svg>
      <figcaption className={`-mt-1 text-[24px] text-terracotta ${lang === 'kn' ? 'font-kannada text-[20px]' : 'font-hand'}`}>
        {t(lang, 'helpersLabel')}
      </figcaption>
    </figure>
  )
}
