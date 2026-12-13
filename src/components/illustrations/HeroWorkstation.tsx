type Props = {
  className?: string
}

/** Isometric multi-device engineering workstation — original SVG, not workplace photography. */
export function HeroWorkstation({ className = '' }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 420"
      role="img"
      aria-label="Isometric illustration of an engineering workstation with multiple notebook test units and network connections"
    >
      <defs>
        <linearGradient id="deskGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1a2a3a" />
          <stop offset="100%" stopColor="#0f1a28" />
        </linearGradient>
        <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e3a4a" />
          <stop offset="100%" stopColor="#122030" />
        </linearGradient>
      </defs>

      {/* Ambient grid floor */}
      <g opacity="0.35" stroke="#263445" strokeWidth="1">
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={`h-${i}`}
            d={`M40 ${340 + i * 8} L600 ${300 + i * 8}`}
          />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <path
            key={`v-${i}`}
            d={`M${80 + i * 55} 400 L${120 + i * 55} 300`}
          />
        ))}
      </g>

      {/* Desk plane */}
      <path
        d="M60 300 L320 220 L580 300 L320 380 Z"
        fill="url(#deskGrad)"
        stroke="#263445"
        strokeWidth="1.5"
      />
      <path d="M60 300 L60 318 L320 398 L320 380 Z" fill="#101820" stroke="#263445" />
      <path d="M320 380 L320 398 L580 318 L580 300 Z" fill="#0d151f" stroke="#263445" />

      {/* Left notebook */}
      <g>
        <path d="M120 270 L210 240 L250 268 L160 298 Z" fill="#172534" stroke="#5EEAD4" strokeWidth="1.2" />
        <path d="M120 270 L160 298 L160 308 L120 280 Z" fill="#0f1822" stroke="#263445" />
        <path d="M160 298 L250 268 L250 278 L160 308 Z" fill="#121c28" stroke="#263445" />
        <path d="M135 262 L200 242 L215 255 L150 275 Z" fill="url(#screenGrad)" stroke="#5EEAD4" strokeWidth="0.8" opacity="0.9" />
        <circle cx="185" cy="255" r="3" fill="#5EEAD4" opacity="0.7" />
      </g>

      {/* Centre open notebook with exposed bay */}
      <g>
        <path d="M250 255 L360 220 L420 260 L310 295 Z" fill="#1a2838" stroke="#94A3B8" strokeWidth="1.2" />
        <path d="M250 255 L310 295 L310 308 L250 268 Z" fill="#101820" />
        <path d="M310 295 L420 260 L420 273 L310 308 Z" fill="#0c141e" />
        {/* Exposed components */}
        <rect x="300" y="248" width="36" height="22" rx="2" transform="skewX(-28)" fill="#263445" stroke="#5EEAD4" strokeWidth="0.8" />
        <rect x="340" y="242" width="28" height="16" rx="1" transform="skewX(-28)" fill="#1e3344" stroke="#94A3B8" strokeWidth="0.7" />
        <rect x="365" y="248" width="22" height="14" rx="1" transform="skewX(-28)" fill="#243848" stroke="#5EEAD4" strokeWidth="0.7" />
        <path d="M280 238 L350 215 L380 238 L310 260 Z" fill="url(#screenGrad)" stroke="#5EEAD4" strokeWidth="1" />
        <path d="M295 232 L340 218" stroke="#5EEAD4" strokeWidth="0.6" opacity="0.5" />
        <path d="M300 240 L345 226" stroke="#5EEAD4" strokeWidth="0.6" opacity="0.4" />
      </g>

      {/* Right notebook */}
      <g>
        <path d="M430 255 L520 225 L560 255 L470 285 Z" fill="#172534" stroke="#94A3B8" strokeWidth="1.1" />
        <path d="M430 255 L470 285 L470 295 L430 265 Z" fill="#0f1822" />
        <path d="M470 285 L560 255 L560 265 L470 295 Z" fill="#121c28" />
        <path d="M445 248 L510 228 L525 242 L460 262 Z" fill="url(#screenGrad)" stroke="#5EEAD4" strokeWidth="0.8" />
      </g>

      {/* Network switch / hub */}
      <g>
        <path d="M200 330 L280 305 L310 325 L230 350 Z" fill="#1a2836" stroke="#5EEAD4" strokeWidth="1" />
        <path d="M200 330 L230 350 L230 358 L200 338 Z" fill="#0e161f" />
        <path d="M230 350 L310 325 L310 333 L230 358 Z" fill="#121a24" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={218 + i * 18} cy={328 - i * 5} r="2.5" fill="#5EEAD4" opacity={0.5 + i * 0.1} />
        ))}
      </g>

      {/* Cable paths */}
      <path
        d="M210 275 C230 300, 220 315, 230 330"
        fill="none"
        stroke="#5EEAD4"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <path
        d="M340 295 C300 310, 270 320, 255 340"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="1.1"
        opacity="0.45"
      />
      <path
        d="M480 280 C450 305, 360 320, 290 335"
        fill="none"
        stroke="#5EEAD4"
        strokeWidth="1.1"
        opacity="0.4"
      />

      {/* Floating component callouts */}
      <g opacity="0.85">
        <rect x="480" y="120" width="70" height="40" rx="4" fill="#172534" stroke="#263445" />
        <text x="515" y="138" textAnchor="middle" fill="#5EEAD4" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          RAM / SSD
        </text>
        <text x="515" y="150" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Sans, sans-serif">
          config swap
        </text>
        <path d="M490 160 L400 230" stroke="#5EEAD4" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.5" />
      </g>

      <g opacity="0.85">
        <rect x="70" y="140" width="80" height="40" rx="4" fill="#172534" stroke="#263445" />
        <text x="110" y="158" textAnchor="middle" fill="#5EEAD4" fontSize="9" fontFamily="IBM Plex Mono, monospace">
          PXE / NIC
        </text>
        <text x="110" y="170" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Sans, sans-serif">
          network boot
        </text>
        <path d="M130 180 L200 260" stroke="#5EEAD4" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.5" />
      </g>
    </svg>
  )
}
