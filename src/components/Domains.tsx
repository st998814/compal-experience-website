import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { experienceDomains } from '../data/domains'
import { domainIconMap } from './illustrations/DomainIcons'
import { SectionHeading } from './SectionHeading'

export function Domains() {
  const [openId, setOpenId] = useState<string | null>(experienceDomains[0]?.id ?? null)

  return (
    <section id="domains" className="scroll-mt-20 border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Section 03"
          title="Technical Experience Domains"
          description="Six areas of day-to-day engineering work in Compal DQA / FIT — expandable for tools, responsibilities and boundaries."
        />

        <div className="grid gap-4 sm:grid-cols-2">
          {experienceDomains.map((domain) => {
            const Icon = domainIconMap[domain.id as keyof typeof domainIconMap]
            const open = openId === domain.id
            return (
              <article
                key={domain.id}
                className={`rounded-lg border bg-surface/50 transition ${
                  open ? 'border-accent/40' : 'border-border'
                }`}
              >
                <button
                  type="button"
                  className="focus-ring flex w-full items-start gap-4 rounded-lg p-5 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : domain.id)}
                >
                  <span className="mt-0.5 shrink-0">{Icon ? <Icon /> : null}</span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-lg font-semibold text-text">{domain.title}</span>
                      <ChevronDown
                        className={`mt-1 h-5 w-5 shrink-0 text-text-secondary transition ${open ? 'rotate-180' : ''}`}
                      />
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-text-secondary">{domain.summary}</span>
                  </span>
                </button>

                {open ? (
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
                ) : null}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
