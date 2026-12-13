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
          <stop offset="0%" stopColor="#1e3348" />
          <stop offset="100%" stopColor="#0f1a28" />
        </linearGradient>
        <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#245566" />
          <stop offset="100%" stopColor="#122030" />
        </linearGradient>
        <linearGradient id="accentWash" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="deskGlow" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
        </radialGradient>
        <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="320" cy="310" rx="260" ry="90" fill="url(#deskGlow)" />

      {/* Ambient isometric grid floor */}
      <g opacity="0.4" stroke="#263445" strokeWidth="1">
        {Array.from({ length: 10 }).map((_, i) => (
          <path key={`h-${i}`} d={`M30 ${330 + i * 7} L610 ${288 + i * 7}`} />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={`v-${i}`} d={`M${60 + i * 48} 400 L${110 + i * 48} 290`} />
        ))}
      </g>

      {/* Circuit traces under desk */}
      <g fill="none" stroke="#5EEAD4" strokeWidth="1" opacity="0.35">
        <path className="cable-dash" d="M90 360 H180 V340 H240" />
        <path className="cable-dash" d="M520 350 H430 V330 H360" />
        <circle cx="240" cy="340" r="2.5" fill="#5EEAD4" className="pulse-soft" />
        <circle cx="360" cy="330" r="2.5" fill="#5EEAD4" className="pulse-soft" />
      </g>

      {/* Desk plane */}
      <path
        d="M60 300 L320 220 L580 300 L320 380 Z"
        fill="url(#deskGrad)"
        stroke="#263445"
        strokeWidth="1.5"
      />
      <path d="M60 300 L320 220 L580 300 L320 240 Z" fill="url(#accentWash)" />
      <path d="M60 300 L60 318 L320 398 L320 380 Z" fill="#101820" stroke="#263445" />
      <path d="M320 380 L320 398 L580 318 L580 300 Z" fill="#0d151f" stroke="#263445" />

      {/* Left notebook */}
      <g className="float-soft" style={{ transformOrigin: '180px 280px', animationDelay: '0.2s' }}>
        <path d="M120 270 L210 240 L250 268 L160 298 Z" fill="#172534" stroke="#5EEAD4" strokeWidth="1.3" />
        <path d="M120 270 L160 298 L160 308 L120 280 Z" fill="#0f1822" stroke="#263445" />
        <path d="M160 298 L250 268 L250 278 L160 308 Z" fill="#121c28" stroke="#263445" />
        <path
          d="M135 262 L200 242 L215 255 L150 275 Z"
          fill="url(#screenGrad)"
          stroke="#5EEAD4"
          strokeWidth="0.9"
          opacity="0.95"
          filter="url(#softGlow)"
        />
        <circle cx="185" cy="255" r="3" fill="#5EEAD4" className="pulse-soft" />
        <path d="M150 268 L175 258 M155 272 L180 262" stroke="#5EEAD4" strokeWidth="0.5" opacity="0.4" />
      </g>

      {/* Centre open notebook with exposed bay */}
      <g>
        <path d="M250 255 L360 220 L420 260 L310 295 Z" fill="#1a2838" stroke="#94A3B8" strokeWidth="1.3" />
        <path d="M250 255 L310 295 L310 308 L250 268 Z" fill="#101820" />
        <path d="M310 295 L420 260 L420 273 L310 308 Z" fill="#0c141e" />
        <rect
          x="300"
          y="248"
          width="36"
          height="22"
          rx="2"
          transform="skewX(-28)"
          fill="#263445"
          stroke="#5EEAD4"
          strokeWidth="0.9"
          filter="url(#softGlow)"
        />
        <rect
          x="340"
          y="242"
          width="28"
          height="16"
          rx="1"
          transform="skewX(-28)"
          fill="#1e3344"
          stroke="#94A3B8"
          strokeWidth="0.7"
        />
        <rect
          x="365"
          y="248"
          width="22"
          height="14"
          rx="1"
          transform="skewX(-28)"
          fill="#243848"
          stroke="#5EEAD4"
          strokeWidth="0.7"
        />
        <path d="M280 238 L350 215 L380 238 L310 260 Z" fill="url(#screenGrad)" stroke="#5EEAD4" strokeWidth="1.1" />
        <path d="M295 232 L340 218" stroke="#5EEAD4" strokeWidth="0.7" opacity="0.55" />
        <path d="M300 240 L345 226" stroke="#5EEAD4" strokeWidth="0.7" opacity="0.4" />
        <path d="M305 246 L348 233" stroke="#94A3B8" strokeWidth="0.5" opacity="0.35" />
      </g>

      {/* Right notebook */}
      <g className="float-soft" style={{ transformOrigin: '500px 260px', animationDelay: '0.9s' }}>
        <path d="M430 255 L520 225 L560 255 L470 285 Z" fill="#172534" stroke="#94A3B8" strokeWidth="1.2" />
        <path d="M430 255 L470 285 L470 295 L430 265 Z" fill="#0f1822" />
        <path d="M470 285 L560 255 L560 265 L470 295 Z" fill="#121c28" />
        <path d="M445 248 L510 228 L525 242 L460 262 Z" fill="url(#screenGrad)" stroke="#5EEAD4" strokeWidth="0.9" />
        <circle cx="490" cy="240" r="2.5" fill="#5EEAD4" opacity="0.65" className="pulse-soft" />
      </g>

      {/* Network switch / hub */}
      <g>
        <path d="M200 330 L280 305 L310 325 L230 350 Z" fill="#1a2836" stroke="#5EEAD4" strokeWidth="1.1" />
        <path d="M200 330 L230 350 L230 358 L200 338 Z" fill="#0e161f" />
        <path d="M230 350 L310 325 L310 333 L230 358 Z" fill="#121a24" />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={i}
            cx={214 + i * 16}
            cy={329 - i * 4.5}
            r="2.4"
            fill="#5EEAD4"
            className="pulse-soft"
            style={{ animationDelay: `${i * 0.25}s` }}
          />
        ))}
      </g>

      {/* Cable paths */}
      <path
        className="cable-dash"
        d="M210 275 C230 300, 220 315, 230 330"
        fill="none"
        stroke="#5EEAD4"
        strokeWidth="1.3"
        opacity="0.65"
      />
      <path
        className="cable-dash"
        d="M340 295 C300 310, 270 320, 255 340"
        fill="none"
        stroke="#94A3B8"
        strokeWidth="1.2"
        opacity="0.5"
        style={{ animationDelay: '0.6s' }}
      />
      <path
        className="cable-dash"
        d="M480 280 C450 305, 360 320, 290 335"
        fill="none"
        stroke="#5EEAD4"
        strokeWidth="1.2"
        opacity="0.45"
        style={{ animationDelay: '1.1s' }}
      />

      {/* Floating component callouts */}
      <g opacity="0.95" className="float-soft" style={{ animationDelay: '1.4s' }}>
        <rect x="480" y="108" width="78" height="44" rx="5" fill="#172534" stroke="#5EEAD4" strokeWidth="1" />
        <text x="519" y="128" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          RAM / SSD
        </text>
        <text x="519" y="142" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Sans, sans-serif">
          config swap
        </text>
        <path d="M490 152 L400 230" stroke="#5EEAD4" strokeWidth="0.9" strokeDasharray="3 2" opacity="0.55" />
      </g>

      <g opacity="0.95" className="float-soft" style={{ animationDelay: '0.4s' }}>
        <rect x="58" y="128" width="88" height="44" rx="5" fill="#172534" stroke="#5EEAD4" strokeWidth="1" />
        <text x="102" y="148" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          PXE / NIC
        </text>
        <text x="102" y="162" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Sans, sans-serif">
          network boot
        </text>
        <path d="M130 172 L200 260" stroke="#5EEAD4" strokeWidth="0.9" strokeDasharray="3 2" opacity="0.55" />
      </g>

      <g opacity="0.9">
        <rect x="270" y="48" width="100" height="40" rx="5" fill="#172534" stroke="#263445" />
        <text x="320" y="66" textAnchor="middle" fill="#5EEAD4" fontSize="10" fontFamily="IBM Plex Mono, monospace">
          BIOS / UEFI
        </text>
        <text x="320" y="78" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Sans, sans-serif">
          flash · validate
        </text>
        <path d="M320 88 L335 215" stroke="#94A3B8" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.45" />
      </g>
    </svg>
  )
}
