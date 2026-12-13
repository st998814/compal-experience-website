import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { hardwareComponents } from '../data/hardware'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

type HotspotMeta = {
  /** Anchor on the component (percent of image) */
  x: number
  y: number
  /** Label anchor */
  lx: number
  ly: number
  /** Approximate silhouette polygon in viewBox 0–100 */
  outline: string
}

/** Positions calibrated to public/illustrations/notebook-exploded.jpg */
const hotspotMeta: Record<string, HotspotMeta> = {
  'cpu-gpu': {
    x: 47,
    y: 45,
    lx: 18,
    ly: 28,
    outline: '42,40 54,40 54,50 42,50',
  },
  ram: {
    x: 52,
    y: 55,
    lx: 72,
    ly: 28,
    outline: '46,52 60,50 61,58 47,60',
  },
  ssd: {
    x: 30,
    y: 50,
    lx: 10,
    ly: 52,
    outline: '24,46 38,44 40,52 26,54',
  },
  bios: {
    x: 57,
    y: 49,
    lx: 78,
    ly: 42,
    outline: '54,46 61,45 62,51 55,52',
  },
  network: {
    x: 70,
    y: 48,
    lx: 88,
    ly: 36,
    outline: '65,44 76,43 77,53 66,54',
  },
  io: {
    x: 90,
    y: 52,
    lx: 96,
    ly: 62,
    outline: '86,46 94,46 94,60 86,60',
  },
  power: {
    x: 32,
    y: 74,
    lx: 12,
    ly: 78,
    outline: '18,64 48,62 50,86 16,88',
  },
}

function DetailPanel({
  component,
  titleRef,
}: {
  component: (typeof hardwareComponents)[number]
  titleRef?: React.RefObject<HTMLHeadingElement | null>
}) {
  return (
    <div className="space-y-4">
      <h3 ref={titleRef} className="text-xl font-semibold text-text">
        {component.label}
      </h3>
      <p className="text-sm leading-relaxed text-text-secondary sm:text-base">{component.summary}</p>

      <div>
        <h4 className="font-mono text-xs tracking-wider text-accent uppercase">What I did</h4>
        <ul className="mt-2 space-y-2">
          {component.whatIDid.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-text">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-mono text-xs tracking-wider text-text-secondary uppercase">
          Tools &amp; Technologies
        </h4>
        <ul className="mt-2 flex flex-wrap gap-2">
          {component.tools.map((t) => (
            <li
              key={t}
              className="rounded border border-border bg-bg/60 px-2.5 py-1 font-mono text-xs text-text-secondary"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function HardwareExplorer() {
  const [activeId, setActiveId] = useState(hardwareComponents[0]?.id ?? 'cpu-gpu')
  const active = hardwareComponents.find((c) => c.id === activeId) ?? hardwareComponents[0]
  const reduce = useReducedMotion()
  const titleRef = useRef<HTMLHeadingElement | null>(null)
  const mobileDetailRef = useRef<HTMLDivElement | null>(null)
  const outlineId = useId()

  const selectionMounted = useRef(false)

  useEffect(() => {
    if (!selectionMounted.current) {
      selectionMounted.current = true
      return
    }
    if (typeof window === 'undefined') return
    if (window.matchMedia('(min-width: 1024px)').matches) return
    const el = titleRef.current ?? mobileDetailRef.current
    if (!el) return
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' })
  }, [activeId, reduce])

  const select = (id: string) => setActiveId(id)

  return (
    <section id="hardware" className="section-wash scroll-mt-24 border-t border-border py-16 sm:py-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Section 02"
          title="Notebook System Validation"
          description="Select a component to see what I tested, how I configured the system, and which tools I used."
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:items-start lg:gap-8">
          {/* Image + hotspots fade as one aligned group */}
          <Reveal y={12}>
            <div>
              <div className="overflow-hidden rounded-xl border border-border bg-[#0B1220]">
                <div className="relative aspect-[16/9] w-full">
                  <img
                    src="/illustrations/notebook-exploded.jpg"
                    alt="Generated photorealistic exploded-view notebook teardown with chassis, cooling, motherboard, memory, storage, wireless card, I/O and battery"
                    className="absolute inset-0 h-full w-full object-cover"
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                  />

                  <svg
                    className="absolute inset-0 h-full w-full"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden
                  >
                    <defs>
                      <filter id={`${outlineId}-glow`} x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="0.35" result="b" />
                        <feMerge>
                          <feMergeNode in="b" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {hardwareComponents.map((c) => {
                      const m = hotspotMeta[c.id]
                      if (!m) return null
                      const selected = c.id === activeId
                      return (
                        <g key={`line-${c.id}`}>
                          <line
                            x1={m.x}
                            y1={m.y}
                            x2={m.lx}
                            y2={m.ly}
                            stroke={selected ? '#5EEAD4' : '#94A3B8'}
                            strokeWidth={selected ? 0.35 : 0.25}
                            vectorEffect="non-scaling-stroke"
                            opacity={selected ? 0.95 : 0.55}
                          />
                        </g>
                      )
                    })}

                    <AnimatePresence>
                      {activeId && hotspotMeta[activeId] ? (
                        <motion.polygon
                          key={activeId}
                          points={hotspotMeta[activeId].outline}
                          fill="rgba(94,234,212,0.08)"
                          stroke="#5EEAD4"
                          strokeWidth={0.55}
                          vectorEffect="non-scaling-stroke"
                          filter={reduce ? undefined : `url(#${outlineId}-glow)`}
                          initial={reduce ? false : { opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={reduce ? undefined : { opacity: 0 }}
                          transition={{ duration: reduce ? 0 : 0.2 }}
                        />
                      ) : null}
                    </AnimatePresence>
                  </svg>

                  {hardwareComponents.map((c) => {
                    const m = hotspotMeta[c.id]
                    if (!m) return null
                    const selected = c.id === activeId
                    return (
                      <button
                        key={c.id}
                        type="button"
                        className={`focus-ring absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded border px-1.5 py-0.5 font-mono text-[10px] leading-none transition sm:text-[11px] ${
                          selected
                            ? 'border-accent bg-bg/90 text-accent'
                            : 'border-border/80 bg-bg/75 text-text-secondary hover:border-accent/40 hover:text-text'
                        }`}
                        style={{ left: `${m.lx}%`, top: `${m.ly}%` }}
                        aria-pressed={selected}
                        aria-label={c.shortLabel}
                        onClick={() => select(c.id)}
                      >
                        {c.shortLabel}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-4 lg:hidden">
                <div className="flex flex-wrap gap-2" role="listbox" aria-label="Notebook components">
                  {hardwareComponents.map((c) => {
                    const selected = c.id === activeId
                    return (
                      <button
                        key={c.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        className={`focus-ring rounded-md border px-3 py-1.5 font-mono text-xs transition ${
                          selected
                            ? 'border-accent bg-accent/10 text-accent'
                            : 'border-border text-text-secondary hover:border-accent/30 hover:text-text'
                        }`}
                        onClick={() => select(c.id)}
                      >
                        {c.shortLabel}
                      </button>
                    )
                  })}
                </div>

                <div
                  ref={mobileDetailRef}
                  className="mt-4 rounded-xl border border-border bg-surface p-4 panel-glow"
                  aria-live="polite"
                >
                  <AnimatePresence mode="wait">
                    {active ? (
                      <motion.div
                        key={active.id}
                        initial={reduce ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <DetailPanel component={active} titleRef={titleRef} />
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Desktop detail — slight delay after image group */}
          <Reveal delay={0.06} y={12} className="hidden lg:block">
            <div
              className="min-h-[22rem] rounded-xl border border-border bg-surface p-5 sm:p-6 panel-glow"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                {active ? (
                  <motion.div
                    key={active.id}
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <DetailPanel component={active} />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
