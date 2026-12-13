import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { caseStudies } from '../data/cases'
import { SectionHeading } from './SectionHeading'

const tabs = ['context', 'responsibilities', 'approach', 'technologies', 'transferable'] as const
type Tab = (typeof tabs)[number]

const tabLabels: Record<Tab, string> = {
  context: 'Engineering Context',
  responsibilities: 'My Responsibilities',
  approach: 'Technical Approach',
  technologies: 'Relevant Technologies',
  transferable: 'Transferable Skills for DC Ops',
}

export function CaseStudies() {
  const [activeId, setActiveId] = useState(caseStudies[0]?.id ?? '')
  const [tab, setTab] = useState<Tab>('context')
  const active = caseStudies.find((c) => c.id === activeId) ?? caseStudies[0]
  const reduce = useReducedMotion()

  return (
    <section id="cases" className="scroll-mt-20 border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Section 05"
          title="Engineering Case Studies"
          description="Four factual scenarios from Compal FIT work. Outcomes are stated only where records support them — no invented root causes or successful fix claims."
        />

        <div className="flex flex-wrap gap-2">
          {caseStudies.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`focus-ring rounded-md border px-3 py-2 text-left text-sm transition sm:px-4 ${
                activeId === c.id
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-border text-text-secondary hover:text-text'
              }`}
              onClick={() => {
                setActiveId(c.id)
                setTab('context')
              }}
              aria-pressed={activeId === c.id}
            >
              {c.title.replace(/^Case 0\d — /, '')}
            </button>
          ))}
        </div>

        {active ? (
          <div className="mt-6 rounded-lg border border-border bg-surface p-5 sm:p-6">
            <h3 className="text-xl font-semibold text-text">{active.title}</h3>
            {active.integrityNote ? (
              <p className="mt-3 border-l-2 border-amber-300/50 pl-3 text-xs leading-relaxed text-text-secondary">
                {active.integrityNote}
              </p>
            ) : null}

            <div
              className="mt-5 flex flex-wrap gap-2 border-b border-border pb-3"
              role="tablist"
              aria-label="Case study detail panels"
            >
              {tabs.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  className={`focus-ring rounded-md px-3 py-1.5 font-mono text-[11px] tracking-wide uppercase transition ${
                    tab === t ? 'bg-bg text-accent' : 'text-text-secondary hover:text-text'
                  }`}
                  onClick={() => setTab(t)}
                >
                  {tabLabels[t]}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${active.id}-${tab}`}
                role="tabpanel"
                className="mt-5"
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {tab === 'context' ? (
                  <p className="text-sm leading-relaxed text-text-secondary sm:text-base">{active.context}</p>
                ) : null}

                {tab === 'responsibilities' || tab === 'approach' || tab === 'transferable' ? (
                  <ul className="space-y-2">
                    {active[tab].map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-text sm:text-base">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {tab === 'technologies' ? (
                  <ul className="flex flex-wrap gap-2">
                    {active.technologies.map((t) => (
                      <li
                        key={t}
                        className="rounded border border-border bg-bg/50 px-3 py-1.5 font-mono text-xs text-text-secondary"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </div>
        ) : null}
      </div>
    </section>
  )
}
