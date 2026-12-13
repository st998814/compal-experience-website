import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { hero, profile } from '../data/profile'
import { TerminalInput } from '../shell/TerminalInput'
import { TerminalOutput } from '../shell/TerminalOutput'

/** Hero: name + portfolio title + highlights, with an operable shell panel. */
export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const gridOpacity = useTransform(scrollYProgress, [0, 0.85], [0.7, 0])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 circuit-bg"
        style={{ opacity: reduce ? 0.7 : gridOpacity }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-20 right-[-12%] h-[22rem] w-[22rem] rounded-full bg-accent/[0.05] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-10">
        <div>
          <p className="font-mono text-sm tracking-wide text-accent">{profile.name}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-text sm:text-5xl sm:leading-[1.1]">
            System Validation Portfolio
          </h1>
          <p className="mt-3 font-mono text-xs text-text-secondary sm:text-sm">{hero.headline}</p>

          <ul className="mt-7 space-y-2.5">
            {hero.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-text sm:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-surface/80 p-4 panel-glow sm:p-5">
          <div className="mb-3 flex items-center gap-2 border-b border-border pb-2 font-mono text-[11px] text-text-secondary">
            <span className="inline-flex gap-1" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-border" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
            </span>
            <span className="text-accent">steven@portfolio</span>
            <span>· workstation</span>
          </div>

          <TerminalOutput maxLines={12} />

          {/* Hero input — desktop also has dock; keep hero input for first-run discovery */}
          <div className="mt-3 border-t border-border pt-3 md:hidden">
            <p className="mb-2 font-mono text-[11px] text-text-secondary">
              Tap a directory above, or open Cmd / Help below.
            </p>
          </div>
          <div className="mt-3 hidden border-t border-border pt-3 md:block">
            <TerminalInput />
          </div>
        </div>
      </div>
    </section>
  )
}
