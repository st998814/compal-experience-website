import { closing, profile } from '../data/profile'

export function Closing() {
  return (
    <section id="closing" className="scroll-mt-20 border-t border-border py-16 sm:py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden px-4 sm:px-6">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" aria-hidden />
        <div className="relative max-w-3xl rounded-lg border border-border bg-surface/70 p-8 sm:p-10">
          <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">Section 08</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-text sm:text-4xl">
            {closing.headline}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">{closing.summary}</p>
          <p className="mt-8 font-mono text-sm text-text">
            {profile.name} · {profile.education}
          </p>
        </div>
      </div>
    </section>
  )
}
