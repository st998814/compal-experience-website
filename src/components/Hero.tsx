import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { hero, profile } from '../data/profile'
import { HeroWorkstation } from './illustrations/HeroWorkstation'

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 circuit-bg opacity-80" aria-hidden />
      <div
        className="pointer-events-none absolute -top-24 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/[0.06] blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-8%] h-[22rem] w-[22rem] rounded-full bg-surface/80 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <motion.p
            className="mb-4 inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-accent uppercase"
            {...fade(0)}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent pulse-soft" aria-hidden />
            {profile.company} · {profile.position}
          </motion.p>

          <motion.h1
            className="text-4xl font-semibold tracking-tight text-balance text-text sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
            {...fade(0.08)}
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
            {...fade(0.16)}
          >
            {hero.supporting}
          </motion.p>

          <motion.ul className="mt-8 space-y-2.5" {...fade(0.24)}>
            {hero.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-text sm:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {item}
              </li>
            ))}
          </motion.ul>

          <motion.div className="mt-10 flex flex-wrap gap-3" {...fade(0.32)}>
            <a
              href={hero.primaryCta.href}
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-bg transition hover:brightness-110"
            >
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-border bg-surface/80 px-5 py-3 text-sm font-medium text-text transition hover:border-accent/50 hover:bg-surface"
            >
              {hero.secondaryCta.label}
              <ArrowDown className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.p className="mt-8 font-mono text-xs text-text-secondary" {...fade(0.4)}>
            {profile.period} · {profile.department} / {profile.team}
          </motion.p>
        </div>

        <motion.div
          className="relative"
          initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -inset-3 rounded-2xl bg-accent/[0.04] blur-xl" aria-hidden />
          <div className="panel-glow relative overflow-hidden rounded-xl border border-border bg-surface/70 p-2 sm:p-3">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
              aria-hidden
            />
            <HeroWorkstation className="h-auto w-full" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
