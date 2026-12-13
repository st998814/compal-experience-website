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
import { profile } from '../data/profile'
import {
  type CommandResult,
  type OutputLine,
  type OutputSegment,
  type ShellAction,
  type UiMode,
  PROMPT_HOST,
  PROMPT_USER,
  WELCOME_TIP,
  nextLineId,
  runCommand,
} from './commands'
import { type DirId, pathOf, tabComplete } from './fs'

type ShellContextValue = {
  mode: UiMode
  cwd: DirId
  promptPath: string
  lines: OutputLine[]
  history: string[]
  hardwareId: string
  caseId: string
  locationHint: string
  guiTerminalOpen: boolean
  setGuiTerminalOpen: (open: boolean) => void
  execute: (raw: string) => void
  runAction: (action: ShellAction) => void
  complete: (input: string) => string | null
  setHardwareId: (id: string) => void
  setCaseId: (id: string) => void
  focusInput: () => void
  registerInputFocus: (fn: (() => void) | null) => void
  enterGui: () => void
  enterCli: () => void
}

const ShellContext = createContext<ShellContextValue | null>(null)

function buildWelcomeLines(): OutputLine[] {
  return [
    {
      id: nextLineId(),
      kind: 'output',
      segments: [{ type: 'text', text: `${profile.name} — System Validation Portfolio`, tone: 'accent' }],
    },
    {
      id: nextLineId(),
      kind: 'output',
      segments: [{ type: 'text', text: WELCOME_TIP, tone: 'muted' }],
    },
    {
      id: nextLineId(),
      kind: 'output',
      segments: [{ type: 'text', text: '', tone: 'muted' }],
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
  const [mode, setMode] = useState<UiMode>('cli')
  const [cwd, setCwd] = useState<DirId>('root')
  const [lines, setLines] = useState<OutputLine[]>(buildWelcomeLines)
  const [history, setHistory] = useState<string[]>([])
  const [hardwareId, setHardwareId] = useState(hardwareComponents[0]?.id ?? 'cpu-gpu')
  const [caseId, setCaseId] = useState(caseStudies[0]?.id ?? 'pxe')
  const [locationHint, setLocationHint] = useState('~')
  const [guiTerminalOpen, setGuiTerminalOpen] = useState(false)
  const focusRef = useRef<(() => void) | null>(null)
  const modeRef = useRef<UiMode>('cli')

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  const enterGui = useCallback(() => {
    setMode('gui')
    setGuiTerminalOpen(false)
    // Land on GUI hero; strip hash so CLI-era hashes cannot surface GUI sections as "entry"
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' } as ScrollToOptions)
  }, [])

  const enterCli = useCallback(() => {
    setMode('cli')
    setGuiTerminalOpen(false)
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    queueMicrotask(() => focusRef.current?.())
  }, [])

  const applyEffects = useCallback(
    (effects: NonNullable<CommandResult['effects']>) => {
      if (effects.clear) setLines([])
      if (effects.cwd) setCwd(effects.cwd)
      if (effects.hardwareId) setHardwareId(effects.hardwareId)
      if (effects.caseId) setCaseId(effects.caseId)
      if (effects.mode === 'gui') enterGui()
      if (effects.mode === 'cli') enterCli()
    },
    [enterGui, enterCli],
  )

  const appendResult = useCallback(
    (prompt: string, command: string, result: CommandResult) => {
      if (!result.effects?.clear) {
        setLines((prev) => {
          const next = [...prev]
          if (command !== '' || result.lines.length > 0) {
            next.push({
              id: nextLineId(),
              kind: 'input',
              prompt,
              command,
            })
          }
          for (const segments of result.lines) {
            next.push({ id: nextLineId(), kind: 'output', segments })
          }
          return next.length > 400 ? next.slice(next.length - 400) : next
        })
      } else {
        // clear: wipe output but keep cwd/history; show a fresh blank screen with no echo
        setLines([])
      }
      if (result.effects) applyEffects(result.effects)
    },
    [applyEffects],
  )

  const execute = useCallback(
    (raw: string) => {
      const command = raw.trim()
      if (command) {
        setHistory((h) => (h[h.length - 1] === command ? h : [...h, command]))
      }
      const result = runCommand(raw, cwd, modeRef.current)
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
        case 'focus-input':
          setGuiTerminalOpen(true)
          queueMicrotask(() => focusRef.current?.())
          break
      }
    },
    [execute],
  )

  const complete = useCallback((input: string) => tabComplete(input, cwd), [cwd])

  const focusInput = useCallback(() => {
    setGuiTerminalOpen(true)
    focusRef.current?.()
  }, [])

  const registerInputFocus = useCallback((fn: (() => void) | null) => {
    focusRef.current = fn
  }, [])

  // GUI-only: scroll location hint for nav chrome
  useEffect(() => {
    if (mode !== 'gui') return
    const nodes = SECTION_ORDER.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    if (nodes.length === 0) return

    const visible = new Map<string, number>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.intersectionRatio)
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
  }, [mode])

  // GUI-only hash navigation. CLI mode ignores hashes so /#cases cannot reveal GUI.
  useEffect(() => {
    if (mode !== 'gui') return
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '')
      if (!hash || hash === 'top') {
        document.getElementById('top')?.scrollIntoView()
        return
      }
      const section = hash === 'motivation' || hash === 'career' ? 'motivation' : hash
      document.getElementById(section)?.scrollIntoView()
    }
    window.addEventListener('hashchange', syncFromHash)
    if (window.location.hash) requestAnimationFrame(syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [mode])

  // On first load in CLI, strip hash so deep links do not imply GUI content exists
  useEffect(() => {
    if (mode === 'cli' && window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }, [mode])

  const value = useMemo<ShellContextValue>(
    () => ({
      mode,
      cwd,
      promptPath: pathOf(cwd),
      lines,
      history,
      hardwareId,
      caseId,
      locationHint,
      guiTerminalOpen,
      setGuiTerminalOpen,
      execute,
      runAction,
      complete,
      setHardwareId,
      setCaseId,
      focusInput,
      registerInputFocus,
      enterGui,
      enterCli,
    }),
    [
      mode,
      cwd,
      lines,
      history,
      hardwareId,
      caseId,
      locationHint,
      guiTerminalOpen,
      execute,
      runAction,
      complete,
      focusInput,
      registerInputFocus,
      enterGui,
      enterCli,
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

export type { OutputSegment, OutputLine, ShellAction, UiMode }
