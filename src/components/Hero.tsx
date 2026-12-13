import { motion, useReducedMotion } from 'motion/react'
import { hero, profile } from '../data/profile'

export function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20">
      <div className="pointer-events-none absolute inset-0 circuit-bg opacity-70" aria-hidden />
      <div
        className="pointer-events-none absolute -top-20 right-[-12%] h-[22rem] w-[22rem] rounded-full bg-accent/[0.05] blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:max-w-4xl sm:px-6">
        <motion.p
          className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-accent uppercase"
          {...fade(0)}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent pulse-soft" aria-hidden />
          {profile.name} · {profile.position}
        </motion.p>

        <motion.p className="mb-4 text-sm font-medium text-accent/90 sm:text-base" {...fade(0.05)}>
          {hero.positioning}
        </motion.p>

        <motion.h1
          className="text-3xl font-semibold tracking-tight text-balance text-text sm:text-5xl sm:leading-[1.1]"
          {...fade(0.1)}
        >
          {hero.headline}
        </motion.h1>

        <motion.ul className="mt-7 space-y-2.5" {...fade(0.16)}>
          {hero.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-text sm:text-base">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              {item}
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
