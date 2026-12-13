import { Check } from 'lucide-react'
import { motivation } from '../data/motivation'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

export function Motivation() {
  return (
    <section id="motivation" className="scroll-mt-24 border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal y={10}>
          <div>
            <SectionHeading animate={false} eyebrow="Section 05 · ~/career" title={motivation.title} />

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-4">
                {motivation.narrative.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-text-secondary">
                    {p}
                  </p>
                ))}

                <div className="pt-2">
                  <h3 className="font-mono text-xs tracking-wider text-accent uppercase">
                    Technical interests
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {motivation.technicalInterests.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-text transition hover:border-accent/35"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <h3 className="font-mono text-xs tracking-wider text-accent uppercase">
                    Open to opportunities
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {motivation.openTo.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-text transition hover:border-accent/35"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface p-5 sm:p-6 panel-glow">
                <h3 className="font-mono text-xs tracking-wider text-accent uppercase">Availability</h3>
                <ul className="mt-4 space-y-3">
                  {motivation.availability.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-text sm:text-base">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
