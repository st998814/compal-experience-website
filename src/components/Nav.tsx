import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { navItems } from '../data/motivation'
import { useShell } from '../shell/ShellContext'

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()
  const { locationHint, promptPath, runAction } = useShell()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: reduce ? 500 : 320,
    damping: reduce ? 50 : 36,
    mass: 0.15,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${
        scrolled
          ? 'border-border/80 bg-bg/85 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
      aria-label="Primary"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="min-w-0 font-mono text-xs sm:text-sm">
          <span className="text-text-secondary">loc </span>
          <span className="text-accent">{locationHint}</span>
          <span className="mx-2 text-border">·</span>
          <span className="text-text-secondary">cwd </span>
          <span className="text-text">{promptPath}</span>
        </div>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const path =
              item.id === 'motivation' ? '~/career' : (`~/${item.id}` as `~/${string}`)
            return (
              <button
                key={item.id}
                type="button"
                className="focus-ring rounded-md px-3 py-2 font-mono text-xs text-text-secondary transition-colors hover:text-text"
                onClick={() => runAction({ type: 'cd', path })}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          className="focus-ring rounded-md border border-border p-2 text-text md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          <span className="sr-only">Toggle navigation</span>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-border bg-bg md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-3">
            {navItems.map((item) => {
              const path =
                item.id === 'motivation' ? '~/career' : (`~/${item.id}` as `~/${string}`)
              return (
                <button
                  key={item.id}
                  type="button"
                  className="focus-ring rounded-md px-2 py-3 text-left font-mono text-sm text-text-secondary hover:text-text"
                  onClick={() => {
                    setOpen(false)
                    runAction({ type: 'cd', path })
                  }}
                >
                  {path}
                  <span className="ml-2 text-text-secondary/70">{item.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent"
        style={{ scaleX: reduce ? scrollYProgress : scaleX }}
        aria-hidden
      />
    </nav>
  )
}
