import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { hero } from '../data/profile'

/** Hero copy is readable immediately; grid softly fades only while leaving the hero. */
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
        <h1 className="text-3xl font-semibold tracking-tight text-balance text-text sm:text-5xl sm:leading-[1.1]">
          {hero.headline}
        </h1>

        <ul className="mt-7 space-y-2.5">
          {hero.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-text sm:text-base">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
