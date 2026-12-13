import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { experienceDomains } from '../data/domains'
import { domainIconMap } from './illustrations/DomainIcons'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

export function Domains() {
  const [openId, setOpenId] = useState<string | null>(experienceDomains[0]?.id ?? null)
  const [desktopStagger, setDesktopStagger] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setDesktopStagger(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  return (
    <section id="domains" className="scroll-mt-24 border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Section 03 · ~/domains"
          title="Technical Experience Domains"
          description="Six areas of day-to-day engineering work in Compal DQA / FIT."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {experienceDomains.map((domain, i) => {
            const Icon = domainIconMap[domain.id as keyof typeof domainIconMap]
            const open = openId === domain.id
            const delay = desktopStagger && !reduce ? Math.min(i, 3) * 0.04 : 0
            return (
              <Reveal key={domain.id} delay={delay} y={10}>
                <article
                  className={`panel-interactive rounded-xl border bg-surface/55 ${
                    open ? 'border-accent/45 panel-glow' : 'border-border'
                  }`}
                >
                  <button
                    type="button"
                    className="focus-ring flex w-full items-start gap-4 rounded-xl p-5 text-left"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? null : domain.id)}
                  >
                    <span className="mt-0.5 shrink-0 rounded-lg border border-border bg-bg/50 p-2">
                      {Icon ? <Icon /> : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-3">
                        <span className="text-lg font-semibold text-text">{domain.title}</span>
                        <ChevronDown
                          className={`mt-1 h-5 w-5 shrink-0 text-text-secondary transition ${open ? 'rotate-180 text-accent' : ''}`}
                        />
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-text-secondary">
                        {domain.summary}
                      </span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        key="details"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border px-5 pb-5">
                          <ul className="mt-4 space-y-2">
                            {domain.details.map((d) => (
                              <li key={d} className="flex gap-2 text-sm text-text">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                                {d}
                              </li>
                            ))}
                          </ul>
                          {domain.note ? (
                            <p className="mt-4 border-l-2 border-accent/40 pl-3 text-xs leading-relaxed text-text-secondary">
                              {domain.note}
                            </p>
                          ) : null}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
