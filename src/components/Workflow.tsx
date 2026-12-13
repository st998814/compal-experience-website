import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { workflowBranches, workflowSteps } from '../data/workflow'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

export function Workflow() {
  const [activeId, setActiveId] = useState(1)
  const active = workflowSteps.find((s) => s.id === activeId) ?? workflowSteps[0]
  const reduce = useReducedMotion()

  return (
    <section id="workflow" className="section-wash scroll-mt-20 border-t border-border py-16 sm:py-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Section 04"
          title="Interactive Engineering Workflow"
          description="Eleven steps from equipment intake through regression. At analysis, the path branches: pass completes the test; an issue enters troubleshooting and defect handling."
        />

        <Reveal delay={0.06}>
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <ol className="relative space-y-1.5" aria-label="Engineering workflow steps">
              <div
                className="absolute top-3 bottom-3 left-[15px] w-px bg-gradient-to-b from-accent/40 via-border to-border sm:left-[19px]"
                aria-hidden
              />
              {workflowSteps.map((step) => {
                const selected = step.id === activeId
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      className={`focus-ring relative flex w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition sm:gap-4 sm:px-4 ${
                        selected
                          ? 'border-accent/50 bg-surface panel-glow'
                          : 'border-transparent hover:border-border hover:bg-surface/40'
                      }`}
                      onClick={() => setActiveId(step.id)}
                      aria-current={selected ? 'step' : undefined}
                    >
                      <span
                        className={`relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs transition ${
                          selected
                            ? 'border-accent bg-accent/15 text-accent'
                            : 'border-border bg-bg text-text-secondary'
                        }`}
                      >
                        {step.id}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-text sm:text-base">{step.title}</span>
                        {step.branch ? (
                          <span
                            className={`mt-1 inline-block font-mono text-[10px] tracking-wider uppercase ${
                              step.branch === 'pass' ? 'text-accent' : 'text-amber-300/90'
                            }`}
                          >
                            Branch · {workflowBranches[step.branch].label}
                          </span>
                        ) : null}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>

            <div className="rounded-xl border border-border bg-surface p-5 sm:p-6 panel-glow" aria-live="polite">
              <AnimatePresence mode="wait">
                {active ? (
                  <motion.div
                    key={active.id}
                    initial={reduce ? false : { opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: -8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="font-mono text-xs text-accent">
                      Step {String(active.id).padStart(2, '0')}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-text">{active.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">{active.task}</p>

                    {active.branch ? (
                      <p className="mt-4 rounded-md border border-border bg-bg/60 px-3 py-2 text-sm text-text">
                        <span className="font-mono text-xs text-accent uppercase">
                          {workflowBranches[active.branch].label}
                        </span>
                        <span className="mt-1 block text-text-secondary">
                          {workflowBranches[active.branch].description}
                        </span>
                      </p>
                    ) : null}

                    <h4 className="mt-6 font-mono text-xs tracking-wider text-text-secondary uppercase">
                      Responsibilities
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {active.responsibilities.map((r) => (
                        <li key={r} className="flex gap-2 text-sm text-text">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                          {r}
                        </li>
                      ))}
                    </ul>

                    <h4 className="mt-6 font-mono text-xs tracking-wider text-text-secondary uppercase">
                      Tools / technologies
                    </h4>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {active.tools.map((t) => (
                        <li
                          key={t}
                          className="rounded border border-border px-2.5 py-1 font-mono text-xs text-text-secondary"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>

                    <h4 className="mt-6 font-mono text-xs tracking-wider text-text-secondary uppercase">
                      Relevance to infrastructure operations
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-text">{active.relevance}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <svg className="mt-8 h-16 w-full" viewBox="0 0 400 48" aria-hidden>
                <path d="M20 24 H160" stroke="#263445" strokeWidth="2" className="cable-dash" />
                <path d="M160 24 H240" stroke="#5EEAD4" strokeWidth="2" opacity="0.75" className="cable-dash" />
                <path d="M240 24 L300 8" stroke="#5EEAD4" strokeWidth="1.5" />
                <path d="M240 24 L300 40" stroke="#94A3B8" strokeWidth="1.5" />
                <text x="308" y="12" fill="#5EEAD4" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  Pass
                </text>
                <text x="308" y="44" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                  Issue
                </text>
                <circle cx="20" cy="24" r="4" fill="#5EEAD4" className="pulse-soft" />
                <circle cx="160" cy="24" r="4" fill="#94A3B8" />
                <circle cx="240" cy="24" r="5" fill="#5EEAD4" className="pulse-soft" />
              </svg>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
