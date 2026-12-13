import { profile } from '../data/profile'
import { hardwareComponents } from '../data/hardware'
import {
  type DirId,
  type FsEntry,
  listDir,
  pathOf,
  resolveCat,
  resolveCd,
  resolveInspect,
} from './fs'

export type OutputSegment =
  | { type: 'text'; text: string; tone?: 'muted' | 'accent' | 'error' | 'default' }
  | { type: 'link'; text: string; action: ShellAction }

export type OutputLine = {
  id: string
  kind: 'input' | 'output'
  prompt?: string
  command?: string
  segments?: OutputSegment[]
}

export type ShellAction =
  | { type: 'cd'; path: string }
  | { type: 'run'; command: string }
  | { type: 'help' }
  | { type: 'focus-input' }

export type UiMode = 'cli' | 'gui'

export type CommandResult = {
  lines: OutputSegment[][]
  effects?: {
    cwd?: DirId
    clear?: boolean
    mode?: UiMode
    hardwareId?: string
    caseId?: string
  }
}

let lineSeq = 0
export function nextLineId() {
  lineSeq += 1
  return `ln-${lineSeq}`
}

function textLine(
  text: string,
  tone?: Extract<OutputSegment, { type: 'text' }>['tone'],
): OutputSegment[] {
  return [{ type: 'text', text, tone }]
}

function entrySegments(entries: FsEntry[]): OutputSegment[][] {
  return entries.map((e) => [
    {
      type: 'link' as const,
      text: e.name,
      action:
        e.kind === 'dir'
          ? ({ type: 'cd', path: e.path } satisfies ShellAction)
          : ({ type: 'run', command: `cat ${e.path}` } satisfies ShellAction),
    },
  ])
}

export function runCommand(raw: string, cwd: DirId, mode: UiMode): CommandResult {
  const trimmed = raw.trim()
  if (!trimmed) return { lines: [] }

  const [cmd, ...rest] = trimmed.split(/\s+/)
  const arg = rest.join(' ').trim()
  const name = cmd.toLowerCase()

  switch (name) {
    case 'help':
      return {
        lines: [
          textLine('Available commands', 'accent'),
          textLine('  help              Show this list'),
          textLine('  ls [path]         List directory entries'),
          textLine('  cd [path]         Change working directory'),
          textLine('  pwd               Print working directory'),
          textLine('  whoami            Profile summary'),
          textLine('  cat <file>        Print a portfolio file'),
          textLine('  inspect <part>    Print a notebook component brief'),
          textLine('  clear             Clear the terminal screen'),
          textLine('  startx            Launch the graphical portfolio'),
          textLine('  exit              Return to full-page CLI (from GUI terminal)'),
          textLine(''),
          textLine('startx', 'accent'),
          textLine('  Switches this tab to the graphical portfolio.'),
          textLine('  Your CLI session (cwd, history, output) is kept.'),
          textLine('  From the GUI, open Terminal and type exit to return.'),
          textLine(''),
          textLine('Examples', 'accent'),
          textLine('  ls'),
          textLine('  cd cases'),
          textLine('  cat pxe.md'),
          textLine('  inspect ssd'),
          textLine('  startx'),
          textLine(''),
          textLine('Tip: Tab completes commands and paths. ↑/↓ recall history.', 'muted'),
        ],
      }

    case 'pwd':
      return { lines: [textLine(pathOf(cwd))] }

    case 'whoami':
      return {
        lines: [
          textLine(profile.name, 'accent'),
          textLine(`${profile.position} · ${profile.company}`),
          textLine(`${profile.department} / ${profile.team}`),
          textLine(profile.period, 'muted'),
          textLine(profile.education),
          textLine(`Target interest: ${profile.targetRole}`, 'muted'),
        ],
      }

    case 'ls': {
      const result = listDir(cwd, arg || undefined)
      if (!result.ok) return { lines: [textLine(result.error, 'error')] }
      if (result.entries.length === 0) {
        return {
          lines: [
            textLine('(empty)', 'muted'),
            textLine('Try: cd ..', 'muted'),
          ],
        }
      }
      return { lines: entrySegments(result.entries) }
    }

    case 'cd': {
      const result = resolveCd(cwd, arg || undefined)
      if (!result.ok) return { lines: [textLine(result.error, 'error')] }
      return {
        lines: [],
        effects: { cwd: result.dir },
      }
    }

    case 'cat': {
      if (!arg) {
        return {
          lines: [
            textLine('cat: missing file operand', 'error'),
            textLine('Try: cat ~/cases/pxe.md', 'muted'),
          ],
        }
      }
      const result = resolveCat(cwd, arg)
      if (!result.ok) return { lines: [textLine(result.error, 'error')] }
      const lines: OutputSegment[][] = [
        textLine(result.path, 'accent'),
        ...result.body.map((line) => textLine(line)),
      ]
      const caseMatch = result.path.match(/\/cases\/([^.]+)\.md$/)
      return {
        lines,
        effects: caseMatch ? { caseId: caseMatch[1] } : undefined,
      }
    }

    case 'inspect': {
      if (!arg) {
        const names = hardwareComponents.map((c) => c.shortLabel).join(', ')
        return {
          lines: [
            textLine('inspect: missing component', 'error'),
            textLine(`Try: ${names}`, 'muted'),
          ],
        }
      }
      const result = resolveInspect(arg)
      if (!result.ok) return { lines: [textLine(result.error, 'error')] }
      const part = hardwareComponents.find((c) => c.id === result.componentId)
      if (!part) return { lines: [textLine('inspect: component not found', 'error')] }
      return {
        lines: [
          textLine(`inspect ${part.shortLabel}`, 'accent'),
          textLine(part.label),
          textLine(''),
          textLine(part.summary),
          textLine(''),
          textLine('What I did', 'accent'),
          ...part.whatIDid.map((item) => textLine(`- ${item}`)),
          textLine(''),
          textLine('Tools & Technologies', 'accent'),
          ...part.tools.map((t) => textLine(`- ${t}`)),
        ],
        effects: { hardwareId: part.id },
      }
    }

    case 'clear':
      return { lines: [], effects: { clear: true } }

    case 'startx':
      if (mode === 'gui') {
        return { lines: [textLine('startx: graphical portfolio already running', 'muted')] }
      }
      return {
        lines: [
          textLine('Starting X…', 'muted'),
          textLine('Graphical portfolio online. Open Terminal and type exit to return.', 'muted'),
        ],
        effects: { mode: 'gui' },
      }

    case 'exit':
      if (mode === 'cli') {
        return {
          lines: [
            textLine('exit: already in CLI. Type startx to launch the graphical portfolio.', 'muted'),
          ],
        }
      }
      return {
        lines: [textLine('Returning to CLI…', 'muted')],
        effects: { mode: 'cli' },
      }

    default:
      return {
        lines: [
          textLine(`command not found: ${cmd}`, 'error'),
          textLine('Type help for available commands.', 'muted'),
        ],
      }
  }
}

export const PROMPT_USER = 'steven'
export const PROMPT_HOST = 'portfolio'

export const WELCOME_TIP =
  'Type help for commands or startx to launch the graphical portfolio.'
