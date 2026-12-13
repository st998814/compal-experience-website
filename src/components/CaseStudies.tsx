import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { caseStudies } from '../data/cases'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

export function CaseStudies() {
  const [activeId, setActiveId] = useState(caseStudies[0]?.id ?? 'pxe')
  const active = caseStudies.find((c) => c.id === activeId) ?? caseStudies[0]
  const reduce = useReducedMotion()

  useEffect(() => {
    const onSelect = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail
      if (caseStudies.some((c) => c.id === detail)) {
        setActiveId(detail)
      }
    }
    window.addEventListener('select-case', onSelect)
    return () => window.removeEventListener('select-case', onSelect)
  }, [])

  return (
    <section id="cases" className="scroll-mt-24 border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal y={12}>
          <div>
            <SectionHeading
              animate={false}
              eyebrow="Section 04"
              title="Engineering Case Studies"
              description="Four factual scenarios from Compal FIT work. Each summary opens on Problem, What I did, and Evidence / handoff — outcomes are stated only where records support them."
            />

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Case studies">
              {caseStudies.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={activeId === c.id}
                  className={`focus-ring rounded-lg border px-3 py-2.5 text-left text-sm transition sm:px-4 ${
                    activeId === c.id
                      ? 'border-accent bg-accent/10 text-accent panel-glow'
                      : 'border-border text-text-secondary hover:border-accent/30 hover:text-text'
                  }`}
                  onClick={() => setActiveId(c.id)}
                >
                  {c.title.replace(/^Case 0\d — /, '')}
                </button>
              ))}
            </div>

            {active ? (
              <div className="mt-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.article
                    key={active.id}
                    id={`case-${active.id}`}
                    className="rounded-xl border border-border bg-surface p-5 sm:p-6 panel-glow"
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="text-xl font-semibold text-text">{active.title}</h3>
                    {active.integrityNote ? (
                      <p className="mt-3 border-l-2 border-amber-300/50 pl-3 text-xs leading-relaxed text-text-secondary">
                        {active.integrityNote}
                      </p>
                    ) : null}

                    <div className="mt-6 space-y-6">
                      <section>
                        <h4 className="font-mono text-xs tracking-wider text-accent uppercase">Problem</h4>
                        <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                          {active.problem}
                        </p>
                      </section>

                      <section>
                        <h4 className="font-mono text-xs tracking-wider text-accent uppercase">What I did</h4>
                        <ul className="mt-2 space-y-2">
                          {active.whatIDid.map((item) => (
                            <li key={item} className="flex gap-2 text-sm text-text sm:text-base">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </section>

                      <section>
                        <h4 className="font-mono text-xs tracking-wider text-accent uppercase">
                          Evidence / handoff
                        </h4>
                        <ul className="mt-2 space-y-2">
                          {active.evidence.map((item) => (
                            <li key={item} className="flex gap-2 text-sm text-text-secondary sm:text-base">
                              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" aria-hidden />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </section>
                    </div>

                    <div className="mt-8 border-t border-border pt-5">
                      <h4 className="font-mono text-xs tracking-wider text-text-secondary uppercase">
                        Technologies
                      </h4>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {active.technologies.map((t) => (
                          <li
                            key={t}
                            className="rounded border border-border bg-bg/50 px-3 py-1.5 font-mono text-xs text-text-secondary"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>

                      <h4 className="mt-5 font-mono text-xs tracking-wider text-text-secondary uppercase">
                        Transferable skills for DC ops
                      </h4>
                      <ul className="mt-2 space-y-2">
                        {active.transferable.map((item) => (
                          <li key={item} className="flex gap-2 text-sm text-text-secondary">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
