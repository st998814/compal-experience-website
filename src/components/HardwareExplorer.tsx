import { useEffect, useId, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { hardwareComponents } from '../data/hardware'
import { useShell } from '../shell/ShellContext'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

type HotspotMeta = {
  x: number
  y: number
  lx: number
  ly: number
  /** Closed path in viewBox 0–100 for pathLength draw */
  path: string
  /** Compact parts use a thin frame + short leader */
  compact?: boolean
}

/** Calibrated to public/illustrations/notebook-exploded.jpg — shared with labels/hotspots. */
const hotspotMeta: Record<string, HotspotMeta> = {
  'cpu-gpu': {
    x: 47,
    y: 45,
    lx: 18,
    ly: 28,
    path: 'M41.5 39.5 H54.5 V50.5 H41.5 Z',
  },
  ram: {
    x: 52,
    y: 55,
    lx: 74,
    ly: 28,
    path: 'M45.5 51.5 L60.5 49.5 L61.8 58.2 L46.8 60.2 Z',
  },
  ssd: {
    x: 30,
    y: 50,
    lx: 10,
    ly: 52,
    path: 'M23.5 45.8 L38.2 43.5 L40.4 52.2 L25.6 54.5 Z',
  },
  bios: {
    x: 57,
    y: 49,
    lx: 78,
    ly: 42,
    path: 'M53.8 45.5 H61.5 V52.2 H53.8 Z',
    compact: true,
  },
  network: {
    x: 70,
    y: 48,
    lx: 88,
    ly: 36,
    path: 'M64.5 43.5 H76.8 V53.8 H64.5 Z',
  },
  io: {
    x: 90,
    y: 52,
    lx: 96,
    ly: 64,
    path: 'M86.2 45.5 H94.2 V61 H86.2 Z',
    compact: true,
  },
  power: {
    x: 32,
    y: 74,
    lx: 12,
    ly: 78,
    path: 'M17.5 63.5 L48.5 61.5 L50.5 86.5 L15.5 88.5 Z',
  },
}

function DetailPanel({
  component,
  titleRef,
  reduce,
}: {
  component: (typeof hardwareComponents)[number]
  titleRef?: React.RefObject<HTMLHeadingElement | null>
  reduce: boolean | null
}) {
  return (
    <div className="space-y-4">
      <h3 ref={titleRef} className="text-xl font-semibold text-text">
        {component.label}
      </h3>
      <p className="text-sm leading-relaxed text-text-secondary sm:text-base">{component.summary}</p>

      <motion.div
        key={`did-${component.id}`}
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
      >
        <h4 className="font-mono text-xs tracking-wider text-accent uppercase">What I did</h4>
        <ul className="mt-2 space-y-2">
          {component.whatIDid.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-text">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </motion.div>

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
  const { hardwareId: activeId, setHardwareId } = useShell()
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

  const select = (id: string) => setHardwareId(id)

  const meta = activeId ? hotspotMeta[activeId] : null

  return (
    <section id="hardware" className="section-wash scroll-mt-24 border-t border-border py-16 sm:py-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Section 02 · ~/hardware"
          title="Notebook System Validation"
          description="Select a component — or run inspect ssd in the shell — to see what I tested, how I configured the system, and which tools I used."
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(18rem,0.75fr)] lg:items-start lg:gap-8">
          {/* Image + hotspots + SVG as one aligned group */}
          <Reveal y={14}>
            <div>
              <div className="overflow-hidden rounded-xl border border-border bg-[#0B1220]">
                <div className="relative aspect-[16/9] w-full">
                  <img
                    src={`${import.meta.env.BASE_URL}illustrations/notebook-exploded.jpg`}
                    alt="Generated photorealistic exploded-view notebook teardown with chassis, cooling, motherboard, memory, storage, wireless card, I/O and battery"
                    className="absolute inset-0 h-full w-full object-cover"
                    width={1280}
                    height={720}
                    loading="lazy"
                    decoding="async"
                  />

                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    aria-hidden
                  >
                    <defs>
                      <filter id={`${outlineId}-glow`} x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur stdDeviation="0.25" result="b" />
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
                        <line
                          key={`lead-${c.id}`}
                          x1={m.x}
                          y1={m.y}
                          x2={m.lx}
                          y2={m.ly}
                          stroke={selected ? '#5EEAD4' : '#94A3B8'}
                          strokeWidth={selected ? 0.35 : 0.22}
                          vectorEffect="non-scaling-stroke"
                          opacity={selected ? 0.95 : 0.45}
                        />
                      )
                    })}

                    <AnimatePresence mode="wait">
                      {meta ? (
                        <motion.path
                          key={activeId}
                          d={meta.path}
                          fill={reduce ? 'rgba(94,234,212,0.06)' : 'rgba(94,234,212,0.07)'}
                          stroke="#5EEAD4"
                          strokeWidth={meta.compact ? 0.45 : 0.55}
                          vectorEffect="non-scaling-stroke"
                          filter={reduce ? undefined : `url(#${outlineId}-glow)`}
                          initial={
                            reduce
                              ? false
                              : { pathLength: 0, opacity: 1 }
                          }
                          animate={{ pathLength: 1, opacity: 1 }}
                          exit={reduce ? undefined : { opacity: 0 }}
                          transition={
                            reduce
                              ? { duration: 0 }
                              : { pathLength: { duration: 0.25, ease: 'easeOut' }, opacity: { duration: 0.15 } }
                          }
                          style={{ fillOpacity: 1 }}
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
                        initial={reduce ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={reduce ? undefined : { opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <DetailPanel component={active} titleRef={titleRef} reduce={reduce} />
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06} y={14} className="hidden lg:block">
            <div
              className="min-h-[22rem] rounded-xl border border-border bg-surface p-5 sm:p-6 panel-glow"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                {active ? (
                  <motion.div
                    key={active.id}
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <DetailPanel component={active} reduce={reduce} />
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
