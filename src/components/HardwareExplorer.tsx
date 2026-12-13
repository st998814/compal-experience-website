import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { hardwareComponents } from '../data/hardware'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

/** Percentage positions over the generated exploded notebook (visuals only). */
const hotspotLayout: Record<string, { left: string; top: string }> = {
  'cpu-gpu': { left: '48%', top: '48%' },
  ram: { left: '34%', top: '22%' },
  ssd: { left: '42%', top: '33%' },
  bios: { left: '56%', top: '54%' },
  network: { left: '60%', top: '36%' },
  io: { left: '17%', top: '68%' },
  power: { left: '50%', top: '74%' },
}

export function HardwareExplorer() {
  const [activeId, setActiveId] = useState(hardwareComponents[0]?.id ?? null)
  const active = hardwareComponents.find((c) => c.id === activeId) ?? hardwareComponents[0]
  const reduce = useReducedMotion()

  return (
    <section id="hardware" className="section-wash scroll-mt-20 border-t border-border py-16 sm:py-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Section 02 · Centrepiece"
          title="Interactive Hardware Explorer"
          description="Select a component on the exploded notebook to see how system-level validation work touched that part of the stack — configurations, responsibilities and tools."
        />

        <Reveal delay={0.06}>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="panel-glow overflow-hidden rounded-xl border border-border bg-surface/50">
              <div className="relative aspect-[16/9] w-full bg-[#0B1220]">
                <img
                  src="/illustrations/notebook-exploded.jpg"
                  alt="Generated photorealistic exploded-view of a brandless notebook showing chassis, motherboard, memory, storage, wireless module, I/O and battery"
                  className="h-full w-full object-cover"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                />

                {hardwareComponents.map((c) => {
                  const pos = hotspotLayout[c.id]
                  if (!pos) return null
                  const selected = activeId === c.id
                  return (
                    <button
                      key={c.id}
                      type="button"
                      className={`focus-ring absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full transition ${
                        selected
                          ? 'h-5 w-5 bg-accent shadow-[0_0_0_3px_rgba(94,234,212,0.35)]'
                          : 'h-3.5 w-3.5 bg-accent/80 ring-2 ring-bg/80 hover:scale-125'
                      }`}
                      style={{ left: pos.left, top: pos.top }}
                      aria-label={`Hotspot ${c.shortLabel}`}
                      aria-pressed={selected}
                      onClick={() => setActiveId(c.id)}
                    />
                  )
                })}

                {active ? (
                  <div
                    className="pointer-events-none absolute right-3 bottom-3 left-3 rounded-md border border-accent/40 bg-bg/85 px-3 py-2 backdrop-blur-sm sm:right-auto sm:left-3 sm:max-w-[14rem]"
                    aria-hidden
                  >
                    <p className="font-mono text-[10px] tracking-wider text-accent uppercase">
                      Selected
                    </p>
                    <p className="text-sm font-medium text-text">{active.label}</p>
                  </div>
                ) : null}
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

            <div className="rounded-xl border border-border bg-surface p-5 sm:p-6 panel-glow" aria-live="polite">
              <AnimatePresence mode="wait">
                {active ? (
                  <motion.div
                    key={active.id}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-mono text-xs tracking-wider text-accent uppercase">{active.label}</p>
                    <p className="mt-3 text-sm leading-relaxed text-text sm:text-base">{active.experience}</p>

                    <h3 className="mt-6 font-mono text-xs tracking-wider text-text-secondary uppercase">
                      Technologies
                    </h3>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {active.technologies.map((t) => (
                        <li
                          key={t}
                          className="rounded border border-border bg-bg/60 px-2.5 py-1 font-mono text-xs text-text-secondary"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <h3 className="mt-6 font-mono text-xs tracking-wider text-text-secondary uppercase">
                      Testing responsibilities
                    </h3>
                    <ul className="mt-2 space-y-2">
                      {active.responsibilities.map((r) => (
                        <li key={r} className="flex gap-2 text-sm text-text-secondary">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
