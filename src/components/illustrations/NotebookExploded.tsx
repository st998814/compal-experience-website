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
  'cpu-gpu': { cx: 280, cy: 175, w: 70, h: 48, labelX: 140, labelY: 90 },
  ram: { cx: 380, cy: 155, w: 90, h: 28, labelX: 500, labelY: 90 },
  ssd: { cx: 250, cy: 250, w: 80, h: 36, labelX: 120, labelY: 280 },
  bios: { cx: 340, cy: 210, w: 50, h: 30, labelX: 480, labelY: 200 },
  network: { cx: 420, cy: 230, w: 55, h: 32, labelX: 520, labelY: 280 },
  io: { cx: 200, cy: 200, w: 36, h: 70, labelX: 90, labelY: 180 },
  power: { cx: 310, cy: 290, w: 100, h: 28, labelX: 360, labelY: 360 },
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
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Base chassis layers (exploded) */}
      <path
        d="M160 300 L400 220 L520 280 L280 360 Z"
        fill="#101820"
        stroke="#263445"
        strokeWidth="1.5"
        opacity="0.9"
      />
      <path
        d="M150 250 L390 170 L510 230 L270 310 Z"
        fill="#172534"
        stroke="#263445"
        strokeWidth="1.5"
      />
      <path
        d="M140 200 L380 120 L500 180 L260 260 Z"
        fill="#1a2838"
        stroke="#94A3B8"
        strokeWidth="1.2"
        opacity="0.85"
      />

      {/* Keyboard deck hint */}
      <path
        d="M200 235 L360 180 L400 205 L240 260 Z"
        fill="#0f1822"
        stroke="#263445"
        strokeWidth="1"
      />

      {/* Screen lid floated up */}
      <path
        d="M300 70 L460 30 L500 80 L340 120 Z"
        fill="#122030"
        stroke="#5EEAD4"
        strokeWidth="1.2"
        opacity="0.85"
      />
      <path
        d="M315 78 L445 42 L470 75 L340 110 Z"
        fill="#0B1220"
        stroke="#263445"
      />

      {components.map((c) => {
        const m = hotspotMeta[c.id]
        if (!m) return null
        const active = activeId === c.id
        return (
          <g key={c.id}>
            <line
              x1={m.cx}
              y1={m.cy}
              x2={m.labelX}
              y2={m.labelY}
              stroke={active ? '#5EEAD4' : '#263445'}
              strokeWidth={active ? 1.4 : 1}
              strokeDasharray={active ? undefined : '4 3'}
            />
            <rect
              x={m.cx - m.w / 2}
              y={m.cy - m.h / 2}
              width={m.w}
              height={m.h}
              rx="3"
              fill={active ? '#1e3a44' : '#1a2836'}
              stroke={active ? '#5EEAD4' : '#94A3B8'}
              strokeWidth={active ? 2 : 1}
              filter={active ? 'url(#glow)' : undefined}
              className="cursor-pointer"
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
              x={m.labelX - 42}
              y={m.labelY - 14}
              width="84"
              height="24"
              rx="4"
              fill="#172534"
              stroke={active ? '#5EEAD4' : '#263445'}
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
              y={m.labelY + 2}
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
