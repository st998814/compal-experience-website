import { ArrowRight } from 'lucide-react'
import { translationIntro, translationMappings } from '../data/translation'
import { SectionHeading } from './SectionHeading'
import { Reveal } from './Reveal'

export function Translation() {
  return (
    <section id="translation" className="section-wash scroll-mt-20 border-t border-border py-16 sm:py-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Section 06 · Focal mapping"
          title={translationIntro.title}
          description={translationIntro.body}
        />

        <Reveal>
          <div className="overflow-hidden rounded-xl border border-border panel-glow">
            <div className="grid grid-cols-[1fr_auto_1fr] gap-px bg-border font-mono text-[10px] tracking-wider text-text-secondary uppercase sm:text-xs">
              <div className="bg-surface px-4 py-3">Notebook validation</div>
              <div className="bg-surface px-2 py-3 text-center text-accent" aria-hidden>
                →
              </div>
              <div className="bg-surface px-4 py-3 text-accent">Data centre operations</div>
            </div>

            <ul className="divide-y divide-border bg-bg/80">
              {translationMappings.map((m, i) => (
                <li
                  key={m.from}
                  className="group grid grid-cols-1 gap-2 px-4 py-4 transition hover:bg-surface/40 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4"
                  style={{ animationDelay: `${i * 40}ms` }}
                >
                  <span className="text-sm text-text">{m.from}</span>
                  <span className="hidden text-accent transition group-hover:translate-x-0.5 sm:inline" aria-hidden>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                  <span className="flex items-center gap-2 text-sm font-medium text-accent sm:justify-start">
                    <ArrowRight className="h-3.5 w-3.5 sm:hidden" aria-hidden />
                    {m.to}
                  </span>
                  <span className="font-mono text-[10px] tracking-wider text-text-secondary uppercase sm:col-span-3">
                    Transferable method — not direct DC platform experience
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
