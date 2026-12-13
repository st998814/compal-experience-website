import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { hero, profile } from '../data/profile'
import { HeroWorkstation } from './illustrations/HeroWorkstation'

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="mb-4 font-mono text-xs tracking-[0.2em] text-accent uppercase">
            {profile.company} · {profile.position}
          </p>
          <motion.h1
            className="text-4xl font-semibold tracking-tight text-balance text-text sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {hero.headline}
          </motion.h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {hero.supporting}
          </p>

          <ul className="mt-8 space-y-2">
            {hero.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-text sm:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={hero.primaryCta.href}
              className="focus-ring inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-bg transition hover:brightness-110"
            >
              {hero.primaryCta.label}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="focus-ring inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 text-sm font-medium text-text transition hover:border-accent/50"
            >
              {hero.secondaryCta.label}
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-8 font-mono text-xs text-text-secondary">
            {profile.period} · {profile.department} / {profile.team}
          </p>
        </div>

        <motion.div
          className="relative"
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="rounded-lg border border-border bg-surface/60 p-2 shadow-[0_0_0_1px_rgba(94,234,212,0.04)]">
            <HeroWorkstation className="h-auto w-full" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
