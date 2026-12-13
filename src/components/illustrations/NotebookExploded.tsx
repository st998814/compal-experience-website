import type { HardwareComponent } from '../../data/hardware'

type Props = {
  activeId: string | null
  onSelect: (id: string) => void
  components: HardwareComponent[]
  className?: string
}

const hotspotMeta: Record<
  string,
  { cx: number; cy: number; w: number; h: number; labelX: number; labelY: number }
> = {
  'cpu-gpu': { cx: 280, cy: 175, w: 74, h: 50, labelX: 130, labelY: 86 },
  ram: { cx: 380, cy: 155, w: 94, h: 30, labelX: 510, labelY: 86 },
  ssd: { cx: 250, cy: 250, w: 84, h: 38, labelX: 110, labelY: 286 },
  bios: { cx: 340, cy: 210, w: 54, h: 32, labelX: 500, labelY: 200 },
  network: { cx: 420, cy: 230, w: 58, h: 34, labelX: 530, labelY: 286 },
  io: { cx: 200, cy: 200, w: 40, h: 74, labelX: 80, labelY: 176 },
  power: { cx: 310, cy: 290, w: 104, h: 30, labelX: 370, labelY: 368 },
}

export function NotebookExploded({ activeId, onSelect, components, className = '' }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 640 420"
      role="img"
      aria-label="Interactive exploded-view notebook with selectable hardware hotspots"
    >
      <defs>
        <linearGradient id="chassisGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e3344" />
          <stop offset="100%" stopColor="#121c28" />
        </linearGradient>
        <radialGradient id="boardGlow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0B1220" stopOpacity="0" />
        </radialGradient>
        <filter id="hotspotGlow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="330" cy="250" rx="220" ry="120" fill="url(#boardGlow)" />

      {/* Base chassis layers (exploded) */}
      <path
        d="M160 300 L400 220 L520 280 L280 360 Z"
        fill="#101820"
        stroke="#263445"
        strokeWidth="1.5"
        opacity="0.95"
      />
      <path d="M150 250 L390 170 L510 230 L270 310 Z" fill="url(#chassisGrad)" stroke="#263445" strokeWidth="1.5" />
      <path
        d="M140 200 L380 120 L500 180 L260 260 Z"
        fill="#1a2838"
        stroke="#94A3B8"
        strokeWidth="1.3"
        opacity="0.9"
      />

      {/* Subtle board traces */}
      <g stroke="#5EEAD4" strokeWidth="0.7" opacity="0.25" fill="none">
        <path d="M200 210 H320 V180 H400" />
        <path d="M230 240 H360" />
        <path d="M280 260 V220 H340" />
      </g>

      {/* Keyboard deck hint */}
      <path d="M200 235 L360 180 L400 205 L240 260 Z" fill="#0f1822" stroke="#263445" strokeWidth="1" />

      {/* Screen lid floated up */}
      <path
        d="M300 70 L460 30 L500 80 L340 120 Z"
        fill="#122030"
        stroke="#5EEAD4"
        strokeWidth="1.3"
        opacity="0.9"
      />
      <path d="M315 78 L445 42 L470 75 L340 110 Z" fill="#0B1220" stroke="#263445" />
      <path d="M330 85 L430 52" stroke="#5EEAD4" strokeWidth="0.6" opacity="0.35" className="cable-dash" />

      {components.map((c) => {
        const m = hotspotMeta[c.id]
        if (!m) return null
        const active = activeId === c.id
        return (
          <g key={c.id} className={active ? 'hotspot-active' : undefined}>
            <line
              x1={m.cx}
              y1={m.cy}
              x2={m.labelX}
              y2={m.labelY}
              stroke={active ? '#5EEAD4' : '#263445'}
              strokeWidth={active ? 1.6 : 1}
              strokeDasharray={active ? undefined : '4 3'}
              opacity={active ? 1 : 0.85}
            />
            <rect
              x={m.cx - m.w / 2}
              y={m.cy - m.h / 2}
              width={m.w}
              height={m.h}
              rx="4"
              fill={active ? '#1e3a44' : '#1a2836'}
              stroke={active ? '#5EEAD4' : '#94A3B8'}
              strokeWidth={active ? 2.2 : 1}
              filter={active ? 'url(#hotspotGlow)' : undefined}
              className="cursor-pointer transition-opacity"
              role="button"
              tabIndex={0}
              aria-pressed={active}
              aria-label={c.label}
              onClick={() => onSelect(c.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(c.id)
                }
              }}
            />
            <text
              x={m.cx}
              y={m.cy + 4}
              textAnchor="middle"
              fill={active ? '#5EEAD4' : '#F1F5F9'}
              fontSize="9"
              fontFamily="IBM Plex Mono, monospace"
              className="pointer-events-none"
            >
              {c.shortLabel}
            </text>
            <rect
              x={m.labelX - 46}
              y={m.labelY - 15}
              width="92"
              height="26"
              rx="5"
              fill="#172534"
              stroke={active ? '#5EEAD4' : '#263445'}
              strokeWidth={active ? 1.4 : 1}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`Select ${c.label}`}
              onClick={() => onSelect(c.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(c.id)
                }
              }}
            />
            <text
              x={m.labelX}
              y={m.labelY + 3}
              textAnchor="middle"
              fill={active ? '#5EEAD4' : '#94A3B8'}
              fontSize="10"
              fontFamily="IBM Plex Sans, sans-serif"
              className="pointer-events-none"
            >
              {c.shortLabel}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
