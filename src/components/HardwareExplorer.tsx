import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { hardwareComponents } from '../data/hardware'
import { SectionHeading } from './SectionHeading'
import { NotebookExploded } from './illustrations/NotebookExploded'

export function HardwareExplorer() {
  const [activeId, setActiveId] = useState(hardwareComponents[0]?.id ?? null)
  const active = hardwareComponents.find((c) => c.id === activeId) ?? hardwareComponents[0]
  const reduce = useReducedMotion()

  return (
    <section id="hardware" className="scroll-mt-20 border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Section 02"
          title="Interactive Hardware Explorer"
          description="Select a component to see how system-level validation work touched that part of the notebook stack — configurations, responsibilities and tools."
        />

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="rounded-lg border border-border bg-surface/40 p-2 sm:p-4">
            <NotebookExploded
              activeId={activeId}
              onSelect={setActiveId}
              components={hardwareComponents}
              className="h-auto w-full"
            />
            <div className="mt-3 flex flex-wrap gap-2 px-2 pb-2 lg:hidden">
              {hardwareComponents.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`focus-ring rounded-md border px-3 py-1.5 font-mono text-xs transition ${
                    activeId === c.id
                      ? 'border-accent bg-accent/10 text-accent'
                      : 'border-border text-text-secondary hover:text-text'
                  }`}
                  onClick={() => setActiveId(c.id)}
                  aria-pressed={activeId === c.id}
                >
                  {c.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5 sm:p-6" aria-live="polite">
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active.id}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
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
                        className="rounded border border-border bg-bg/50 px-2.5 py-1 font-mono text-xs text-text-secondary"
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
      </div>
    </section>
  )
}
