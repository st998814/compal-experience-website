import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { hardwareComponents } from '../data/hardware'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

/** Percentage positions over the exploded notebook teardown (visuals only). */
const hotspotLayout: Record<string, { left: number; top: number; popup: 'left' | 'right' | 'top' | 'bottom' }> =
  {
    'cpu-gpu': { left: 48, top: 44, popup: 'left' },
    ram: { left: 52, top: 54, popup: 'right' },
    ssd: { left: 28, top: 48, popup: 'right' },
    bios: { left: 58, top: 48, popup: 'left' },
    network: { left: 70, top: 48, popup: 'left' },
    io: { left: 88, top: 52, popup: 'left' },
    power: { left: 32, top: 74, popup: 'top' },
  }

const FOCUS_RADIUS = '14%'

export function HardwareExplorer() {
  const [activeId, setActiveId] = useState(hardwareComponents[0]?.id ?? null)
  const active = hardwareComponents.find((c) => c.id === activeId) ?? null
  const reduce = useReducedMotion()
  const pos = activeId ? hotspotLayout[activeId] : null

  const sharpClip = useMemo(() => {
    if (!pos) return undefined
    return `circle(${FOCUS_RADIUS} at ${pos.left}% ${pos.top}%)`
  }, [pos])

  return (
    <section id="hardware" className="section-wash scroll-mt-20 border-t border-border py-16 sm:py-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Section 02"
          title="Notebook System Validation"
          description="Select a component to see what I tested, how I configured the system, and which tools I used."
        />

        <Reveal delay={0.06}>
          <div className="panel-glow overflow-hidden rounded-xl border border-border bg-surface/50">
            <div className="relative aspect-[16/9] w-full bg-[#0B1220]">
              {/* Blurred base — unselected areas */}
              <img
                src="/illustrations/notebook-exploded.jpg"
                alt=""
                aria-hidden
                className={`absolute inset-0 h-full w-full object-cover transition duration-300 ${
                  activeId && !reduce ? 'scale-[1.02] blur-[3px] brightness-75' : ''
                }`}
                width={1280}
                height={720}
                decoding="async"
              />

              {/* Sharp focus region for selected component */}
              {activeId && pos && !reduce ? (
                <img
                  src="/illustrations/notebook-exploded.jpg"
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  style={{ clipPath: sharpClip }}
                  width={1280}
                  height={720}
                  decoding="async"
                />
              ) : null}

              {/* Accessible primary image when reduced motion / no selection blur */}
              {(!activeId || reduce) && (
                <img
                  src="/illustrations/notebook-exploded.jpg"
                  alt="Generated photorealistic exploded-view notebook teardown with chassis, cooling assembly, motherboard, memory, storage, wireless card, I/O and battery"
                  className="absolute inset-0 h-full w-full object-cover"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                />
              )}

              {/* Teal selection ring */}
              {pos ? (
                <div
                  className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent shadow-[0_0_0_4px_rgba(94,234,212,0.2)]"
                  style={{
                    left: `${pos.left}%`,
                    top: `${pos.top}%`,
                    width: 'min(18%, 7rem)',
                    height: 'min(26%, 7rem)',
                  }}
                  aria-hidden
                />
              ) : null}

              {hardwareComponents.map((c) => {
                const p = hotspotLayout[c.id]
                if (!p) return null
                const selected = activeId === c.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`focus-ring absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-full transition ${
                      selected
                        ? 'h-4 w-4 bg-accent shadow-[0_0_0_3px_rgba(94,234,212,0.4)]'
                        : 'h-3 w-3 bg-accent/75 ring-2 ring-bg/70 hover:scale-125'
                    }`}
                    style={{ left: `${p.left}%`, top: `${p.top}%` }}
                    aria-label={`Hotspot ${c.shortLabel}`}
                    aria-pressed={selected}
                    onClick={() => setActiveId(c.id)}
                  />
                )
              })}

              {/* In-image popup — no side card */}
              <AnimatePresence mode="wait">
                {active && pos ? (
                  <motion.div
                    key={active.id}
                    role="dialog"
                    aria-label={active.label}
                    aria-live="polite"
                    className="absolute z-30 max-h-[70%] w-[min(92%,20rem)] overflow-y-auto rounded-lg border border-accent/45 bg-bg/92 p-3 shadow-xl backdrop-blur-md sm:p-4"
                    style={popupStyle(pos)}
                    initial={reduce ? false : { opacity: 0, scale: 0.96, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                  >
                    <p className="font-mono text-[10px] tracking-wider text-accent uppercase sm:text-xs">
                      {active.label}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-text sm:text-sm">{active.experience}</p>

                    <h3 className="mt-3 font-mono text-[10px] tracking-wider text-text-secondary uppercase">
                      Technologies
                    </h3>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">
                      {active.technologies.map((t) => (
                        <li
                          key={t}
                          className="rounded border border-border bg-surface/80 px-2 py-0.5 font-mono text-[10px] text-text-secondary"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <h3 className="mt-3 font-mono text-[10px] tracking-wider text-text-secondary uppercase">
                      Testing responsibilities
                    </h3>
                    <ul className="mt-1.5 space-y-1.5">
                      {active.responsibilities.map((r) => (
                        <li key={r} className="flex gap-2 text-[11px] leading-snug text-text-secondary sm:text-xs">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <p className="border-t border-border px-4 py-2 font-mono text-[10px] tracking-wide text-text-secondary uppercase">
              Generated technical schematic — not a workplace photograph
            </p>

            <div className="flex flex-wrap gap-2 border-t border-border p-3 sm:p-4">
              {hardwareComponents.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`focus-ring rounded-md border px-3 py-1.5 font-mono text-xs transition ${
                    activeId === c.id
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-border text-text-secondary hover:border-accent/30 hover:text-text'
                  }`}
                  onClick={() => setActiveId(c.id)}
                  aria-label={`Select ${c.shortLabel}`}
                  aria-pressed={activeId === c.id}
                >
                  {c.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function popupStyle(pos: { left: number; top: number; popup: 'left' | 'right' | 'top' | 'bottom' }) {
  const gap = 3
  switch (pos.popup) {
    case 'left':
      return {
        left: undefined,
        right: `${100 - pos.left + gap}%`,
        top: `${Math.max(4, pos.top - 18)}%`,
      } as const
    case 'right':
      return {
        left: `${pos.left + gap}%`,
        top: `${Math.max(4, pos.top - 18)}%`,
      } as const
    case 'top':
      return {
        left: `${Math.min(Math.max(pos.left - 18, 4), 55)}%`,
        bottom: `${100 - pos.top + gap}%`,
      } as const
    case 'bottom':
      return {
        left: `${Math.min(Math.max(pos.left - 18, 4), 55)}%`,
        top: `${pos.top + gap}%`,
      } as const
  }
}
