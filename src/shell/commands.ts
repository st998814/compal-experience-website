import { profile } from '../data/profile'
import { caseStudies } from '../data/cases'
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
  /** Echo of the prompt + command for input lines */
  prompt?: string
  command?: string
  segments?: OutputSegment[]
}

export type ShellAction =
  | { type: 'cd'; path: string }
  | { type: 'open-case'; caseId: string }
  | { type: 'inspect'; componentId: string }
  | { type: 'help' }
  | { type: 'run'; command: string }
  | { type: 'focus-input' }

export type CommandResult = {
  lines: OutputSegment[][]
  /** Side effects applied by the shell host */
  effects?: {
    cwd?: DirId
    scrollTo?: string
    hash?: string
    caseId?: string
    hardwareId?: string
    clear?: boolean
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
          : ({ type: 'open-case', caseId: e.caseId! } satisfies ShellAction),
    },
  ])
}

export function runCommand(raw: string, cwd: DirId): CommandResult {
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
          textLine('  cd [path]         Change directory / jump to section'),
          textLine('  pwd               Print working directory'),
          textLine('  whoami            Profile summary'),
          textLine('  cat <file>        Open a case study (.md)'),
          textLine('  inspect <part>    Select a notebook component'),
          textLine('  clear             Clear terminal output'),
          textLine(''),
          textLine('Examples (clickable)', 'accent'),
          [
            { type: 'text', text: '  ' },
            { type: 'link', text: 'ls', action: { type: 'run', command: 'ls' } },
            { type: 'text', text: '   ' },
            { type: 'link', text: 'cd domains', action: { type: 'run', command: 'cd domains' } },
            { type: 'text', text: '   ' },
            { type: 'link', text: 'inspect ssd', action: { type: 'run', command: 'inspect ssd' } },
          ],
          [
            { type: 'text', text: '  ' },
            {
              type: 'link',
              text: 'cat ~/cases/pxe.md',
              action: { type: 'run', command: 'cat ~/cases/pxe.md' },
            },
          ],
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
        ],
      }

    case 'ls': {
      const result = listDir(cwd, arg || undefined)
      if (!result.ok) return { lines: [textLine(result.error, 'error')] }
      if (result.entries.length === 0) {
        return {
          lines: [
            textLine('(no files here)', 'muted'),
            [
              { type: 'text', text: 'Return with ', tone: 'muted' },
              { type: 'link', text: 'cd ..', action: { type: 'run', command: 'cd ..' } },
              { type: 'text', text: ' or ', tone: 'muted' },
              { type: 'link', text: 'cd ~', action: { type: 'run', command: 'cd ~' } },
              { type: 'text', text: '.', tone: 'muted' },
            ],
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
        effects: {
          cwd: result.dir,
          scrollTo: result.sectionId,
          hash: result.sectionId === 'top' ? '#' : `#${result.sectionId}`,
        },
      }
    }

    case 'cat': {
      if (!arg) return { lines: [textLine('cat: missing file operand', 'error'), textLine('Try: cat ~/cases/pxe.md', 'muted')] }
      const result = resolveCat(cwd, arg)
      if (!result.ok) return { lines: [textLine(result.error, 'error')] }
      const study = caseStudies.find((c) => c.id === result.caseId)
      return {
        lines: [
          textLine(result.path, 'accent'),
          textLine(study?.title ?? result.caseId),
          textLine('Opening case study…', 'muted'),
        ],
        effects: {
          cwd: 'cases',
          caseId: result.caseId,
          scrollTo: 'cases',
          hash: '#cases',
        },
      }
    }

    case 'inspect': {
      if (!arg) {
        const names = hardwareComponents.map((c) => c.shortLabel).join(', ')
        return { lines: [textLine('inspect: missing component', 'error'), textLine(`Try: ${names}`, 'muted')] }
      }
      const result = resolveInspect(arg)
      if (!result.ok) return { lines: [textLine(result.error, 'error')] }
      const part = hardwareComponents.find((c) => c.id === result.componentId)
      return {
        lines: [
          textLine(`inspect ${part?.shortLabel ?? arg}`, 'accent'),
          textLine('Highlighting component outline…', 'muted'),
        ],
        effects: {
          cwd: 'hardware',
          hardwareId: result.componentId,
          scrollTo: 'hardware',
          hash: '#hardware',
        },
      }
    }

    case 'clear':
      return { lines: [], effects: { clear: true } }

    default:
      return {
        lines: [
          textLine(`command not found: ${cmd}`, 'error'),
          [
            { type: 'text', text: 'Type ', tone: 'muted' },
            { type: 'link', text: 'help', action: { type: 'help' } },
            { type: 'text', text: ' for available commands.', tone: 'muted' },
          ],
        ],
      }
  }
}

export const PROMPT_USER = 'steven'
export const PROMPT_HOST = 'portfolio'
