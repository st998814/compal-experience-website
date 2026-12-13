import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Terminal } from 'lucide-react'
import { hero, profile } from '../data/profile'
import { useShell } from '../shell/ShellContext'

/** GUI hero — mounted only after startx. */
export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const reduce = useReducedMotion()
  const { setGuiTerminalOpen, focusInput } = useShell()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const gridOpacity = useTransform(scrollYProgress, [0, 0.85], [0.7, 0])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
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

      <div className="relative mx-auto max-w-3xl px-4 sm:max-w-4xl sm:px-6">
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

        <button
          type="button"
          className="focus-ring mt-8 inline-flex items-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-4 py-2.5 font-mono text-sm text-accent"
          onClick={() => {
            setGuiTerminalOpen(true)
            queueMicrotask(() => focusInput())
          }}
        >
          <Terminal className="h-4 w-4" />
          Open Terminal · exit to CLI
        </button>
      </div>
    </section>
  )
}
