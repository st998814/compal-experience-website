import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { hardwareComponents } from '../data/hardware'
import { caseStudies } from '../data/cases'
import {
  type CommandResult,
  type OutputLine,
  type OutputSegment,
  type ShellAction,
  PROMPT_HOST,
  PROMPT_USER,
  nextLineId,
  runCommand,
} from './commands'
import { type DirId, DIR_META, pathOf, tabComplete } from './fs'

type ShellContextValue = {
  cwd: DirId
  promptPath: string
  lines: OutputLine[]
  history: string[]
  hardwareId: string
  caseId: string
  /** Scroll-derived location for the nav chrome only */
  locationHint: string
  mobileInputOpen: boolean
  setMobileInputOpen: (open: boolean) => void
  execute: (raw: string) => void
  runAction: (action: ShellAction) => void
  complete: (input: string) => string | null
  setHardwareId: (id: string) => void
  setCaseId: (id: string) => void
  focusInput: () => void
  registerInputFocus: (fn: (() => void) | null) => void
}

const ShellContext = createContext<ShellContextValue | null>(null)

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function applyHash(hash: string) {
  const next = hash === '#' ? `${window.location.pathname}${window.location.search}` : hash
  if (hash === '#') {
    window.history.pushState(null, '', next)
  } else if (window.location.hash !== hash) {
    window.history.pushState(null, '', hash)
  }
}

function buildInitialLines(): OutputLine[] {
  return [
    {
      id: nextLineId(),
      kind: 'input',
      prompt: `~`,
      command: 'ls',
    },
    {
      id: nextLineId(),
      kind: 'output',
      segments: [{ type: 'link', text: 'hardware/', action: { type: 'cd', path: '~/hardware' } }],
    },
    {
      id: nextLineId(),
      kind: 'output',
      segments: [{ type: 'link', text: 'domains/', action: { type: 'cd', path: '~/domains' } }],
    },
    {
      id: nextLineId(),
      kind: 'output',
      segments: [{ type: 'link', text: 'cases/', action: { type: 'cd', path: '~/cases' } }],
    },
    {
      id: nextLineId(),
      kind: 'output',
      segments: [{ type: 'link', text: 'career/', action: { type: 'cd', path: '~/career' } }],
    },
    {
      id: nextLineId(),
      kind: 'output',
      segments: [
        { type: 'text', text: 'Type ', tone: 'muted' },
        { type: 'link', text: 'help', action: { type: 'help' } },
        { type: 'text', text: ' · click a directory or enter a command.', tone: 'muted' },
      ],
    },
  ]
}

const SECTION_ORDER = [
  { id: 'top', path: '~' },
  { id: 'hardware', path: '~/hardware' },
  { id: 'domains', path: '~/domains' },
  { id: 'cases', path: '~/cases' },
  { id: 'motivation', path: '~/career' },
] as const

export function ShellProvider({ children }: { children: ReactNode }) {
  const [cwd, setCwd] = useState<DirId>('root')
  const [lines, setLines] = useState<OutputLine[]>(buildInitialLines)
  const [history, setHistory] = useState<string[]>([])
  const [hardwareId, setHardwareId] = useState(hardwareComponents[0]?.id ?? 'cpu-gpu')
  const [caseId, setCaseId] = useState(caseStudies[0]?.id ?? 'pxe')
  const [locationHint, setLocationHint] = useState('~')
  const [mobileInputOpen, setMobileInputOpen] = useState(false)
  const focusRef = useRef<(() => void) | null>(null)
  const suppressHashScroll = useRef(false)

  const applyEffects = useCallback((effects: NonNullable<CommandResult['effects']>) => {
    if (effects.clear) {
      setLines([])
    }
    if (effects.cwd) setCwd(effects.cwd)
    if (effects.hardwareId) setHardwareId(effects.hardwareId)
    if (effects.caseId) setCaseId(effects.caseId)
    if (effects.hash !== undefined) {
      suppressHashScroll.current = true
      applyHash(effects.hash)
      queueMicrotask(() => {
        suppressHashScroll.current = false
      })
    }
    if (effects.scrollTo) {
      // Defer so selection state paints before scroll
      requestAnimationFrame(() => scrollToId(effects.scrollTo!))
    }
  }, [])

  const appendResult = useCallback((prompt: string, command: string, result: CommandResult) => {
    setLines((prev) => {
      const next = [...prev]
      next.push({
        id: nextLineId(),
        kind: 'input',
        prompt,
        command,
      })
      for (const segments of result.lines) {
        next.push({ id: nextLineId(), kind: 'output', segments })
      }
      // Cap history length for DOM size
      return next.length > 200 ? next.slice(next.length - 200) : next
    })
    if (result.effects) applyEffects(result.effects)
  }, [applyEffects])

  const execute = useCallback(
    (raw: string) => {
      const command = raw.trim()
      if (command) {
        setHistory((h) => (h[h.length - 1] === command ? h : [...h, command]))
      }
      const result = runCommand(raw, cwd)
      appendResult(pathOf(cwd), command, result)
    },
    [cwd, appendResult],
  )

  const runAction = useCallback(
    (action: ShellAction) => {
      switch (action.type) {
        case 'help':
          execute('help')
          break
        case 'run':
          execute(action.command)
          break
        case 'cd':
          execute(action.path === '~' ? 'cd ~' : `cd ${action.path}`)
          break
        case 'open-case':
          execute(`cat ~/cases/${action.caseId}.md`)
          break
        case 'inspect':
          execute(`inspect ${action.componentId}`)
          break
        case 'focus-input':
          setMobileInputOpen(true)
          queueMicrotask(() => focusRef.current?.())
          break
      }
    },
    [execute],
  )

  const complete = useCallback((input: string) => tabComplete(input, cwd), [cwd])

  const focusInput = useCallback(() => {
    setMobileInputOpen(true)
    focusRef.current?.()
  }, [])

  const registerInputFocus = useCallback((fn: (() => void) | null) => {
    focusRef.current = fn
  }, [])

  // Scroll location hint for nav (does not change shell cwd)
  useEffect(() => {
    const nodes = SECTION_ORDER.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    if (nodes.length === 0) return

    const visible = new Map<string, number>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          visible.set(e.target.id, e.intersectionRatio)
        }
        let best: (typeof SECTION_ORDER)[number] = SECTION_ORDER[0]
        let bestRatio = -1
        for (const s of SECTION_ORDER) {
          const r = visible.get(s.id) ?? 0
          if (r > bestRatio) {
            bestRatio = r
            best = s
          }
        }
        if (bestRatio > 0.08) setLocationHint(best.path)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75] },
    )
    for (const n of nodes) io.observe(n)
    return () => io.disconnect()
  }, [])

  // Browser hash / back-forward — section navigation without changing shell cwd unless hash maps to dir
  useEffect(() => {
    const syncFromHash = () => {
      if (suppressHashScroll.current) return
      const hash = window.location.hash.replace(/^#/, '')
      if (!hash || hash === 'top') {
        scrollToId('top')
        return
      }
      const section = hash === 'motivation' || hash === 'career' ? 'motivation' : hash
      if (document.getElementById(section)) scrollToId(section)
    }
    window.addEventListener('hashchange', syncFromHash)
    // Initial hash
    if (window.location.hash) {
      requestAnimationFrame(syncFromHash)
    }
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  const value = useMemo<ShellContextValue>(
    () => ({
      cwd,
      promptPath: pathOf(cwd),
      lines,
      history,
      hardwareId,
      caseId,
      locationHint,
      mobileInputOpen,
      setMobileInputOpen,
      execute,
      runAction,
      complete,
      setHardwareId,
      setCaseId,
      focusInput,
      registerInputFocus,
    }),
    [
      cwd,
      lines,
      history,
      hardwareId,
      caseId,
      locationHint,
      mobileInputOpen,
      execute,
      runAction,
      complete,
      focusInput,
      registerInputFocus,
    ],
  )

  return <ShellContext.Provider value={value}>{children}</ShellContext.Provider>
}

export function useShell() {
  const ctx = useContext(ShellContext)
  if (!ctx) throw new Error('useShell must be used within ShellProvider')
  return ctx
}

export function formatPrompt(path: string) {
  return `${PROMPT_USER}@${PROMPT_HOST}:${path}$`
}

export function sectionLabelForPath(path: string) {
  if (path === '~') return 'home'
  const key = path.replace(/^~\//, '') as keyof typeof DIR_META
  return DIR_META[key]?.label ?? path
}

export type { OutputSegment, OutputLine, ShellAction }
