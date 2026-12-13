import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  className?: string
  delay?: number
  /** Vertical offset in px — keep short (≈10–12). */
  y?: number
} & Omit<HTMLMotionProps<'div'>, 'children'>

const EASE = [0.22, 1, 0.36, 1] as const

/** One-shot scroll entrance: opacity + short translate. Never replays. */
export function Reveal({ children, className = '', delay = 0, y = 12, ...rest }: Props) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -5% 0px' }}
      transition={{ duration: 0.25, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
