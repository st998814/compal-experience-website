import { caseStudies } from '../data/cases'
import { hardwareComponents } from '../data/hardware'

/** Virtual portfolio filesystem — frontend only. */
export type DirId = 'root' | 'hardware' | 'domains' | 'cases' | 'career'

export type FsEntry = {
  name: string
  kind: 'dir' | 'file'
  /** Absolute path e.g. ~/cases/pxe.md */
  path: string
  /** Section element id for scroll/hash */
  sectionId?: string
  /** Case study id when this is a case file */
  caseId?: string
}

export const DIR_META: Record<
  Exclude<DirId, 'root'>,
  { path: string; sectionId: string; label: string }
> = {
  hardware: { path: '~/hardware', sectionId: 'hardware', label: 'Notebook System Validation' },
  domains: { path: '~/domains', sectionId: 'domains', label: 'Technical Experience Domains' },
  cases: { path: '~/cases', sectionId: 'cases', label: 'Engineering Case Studies' },
  career: { path: '~/career', sectionId: 'motivation', label: 'Career Direction' },
}

export const ROOT_DIRS: FsEntry[] = [
  { name: 'hardware/', kind: 'dir', path: '~/hardware', sectionId: 'hardware' },
  { name: 'domains/', kind: 'dir', path: '~/domains', sectionId: 'domains' },
  { name: 'cases/', kind: 'dir', path: '~/cases', sectionId: 'cases' },
  { name: 'career/', kind: 'dir', path: '~/career', sectionId: 'motivation' },
]

export const CASE_FILES: FsEntry[] = caseStudies.map((c) => ({
  name: `${c.id}.md`,
  kind: 'file' as const,
  path: `~/cases/${c.id}.md`,
  sectionId: 'cases',
  caseId: c.id,
}))

function aliasKey(value: string) {
  return value
    .toLowerCase()
    .replace(/[‑–—]/g, '-')
    .replace(/\s+/g, '')
}

export const HARDWARE_ALIASES: Record<string, string> = Object.fromEntries(
  hardwareComponents.flatMap((c) => {
    const keys = [
      c.id,
      c.shortLabel,
      c.label,
      c.id.replace('-', ''),
      c.id.replace('-', '/'),
    ]
    if (c.id === 'network') keys.push('wifi', 'wi-fi', 'wlan')
    if (c.id === 'cpu-gpu') keys.push('cpu', 'gpu', 'cpu/gpu')
    if (c.id === 'io') keys.push('i/o', 'ports')
    return keys.map((k) => [aliasKey(k), c.id] as const)
  }),
)

export function normalizePath(input: string, cwd: DirId): string {
  let raw = input.trim()
  if (!raw) return pathOf(cwd)
  if (raw === '~' || raw === '~/') return '~'
  if (raw.startsWith('~/')) {
    // keep
  } else if (raw.startsWith('/')) {
    raw = `~${raw === '/' ? '' : raw}`
  } else if (raw === '.') {
    return pathOf(cwd)
  } else if (raw === '..') {
    return cwd === 'root' ? '~' : '~'
  } else {
    // relative to cwd
    const base = pathOf(cwd)
    raw = base === '~' ? `~/${raw}` : `${base}/${raw}`
  }
  // collapse
  const parts = raw.replace(/^~\//, '').replace(/^~$/, '').split('/').filter(Boolean)
  const stack: string[] = []
  for (const p of parts) {
    if (p === '.' || p === '') continue
    if (p === '..') {
      stack.pop()
      continue
    }
    stack.push(p)
  }
  return stack.length === 0 ? '~' : `~/${stack.join('/')}`
}

export function pathOf(cwd: DirId): string {
  return cwd === 'root' ? '~' : DIR_META[cwd].path
}

export function dirFromPath(abs: string): DirId | null {
  if (abs === '~' || abs === '~/') return 'root'
  if (abs === '~/hardware' || abs.startsWith('~/hardware/')) return 'hardware'
  if (abs === '~/domains' || abs.startsWith('~/domains/')) return 'domains'
  if (abs === '~/cases' || abs.startsWith('~/cases/')) return 'cases'
  if (abs === '~/career' || abs.startsWith('~/career/')) return 'career'
  return null
}

export function promptPath(cwd: DirId): string {
  return pathOf(cwd)
}

export function listDir(cwd: DirId, target?: string): { ok: true; entries: FsEntry[] } | { ok: false; error: string } {
  if (!target) {
    if (cwd === 'root') return { ok: true, entries: ROOT_DIRS }
    if (cwd === 'cases') return { ok: true, entries: CASE_FILES }
    // Leaf sections — no nested files in v1; empty listing is intentional.
    return { ok: true, entries: [] }
  }

  const abs = normalizePath(target, cwd)
  if (abs === '~') return { ok: true, entries: ROOT_DIRS }
  if (abs === '~/cases') return { ok: true, entries: CASE_FILES }
  if (abs === '~/hardware' || abs === '~/domains' || abs === '~/career') {
    return { ok: true, entries: [] }
  }
  // ls a case file — treat as single entry
  const file = CASE_FILES.find((f) => f.path === abs || `~/cases/${target}` === f.path)
  if (file) return { ok: true, entries: [file] }

  return { ok: false, error: `ls: cannot access '${target}': No such file or directory` }
}

export function resolveCd(
  cwd: DirId,
  arg?: string,
): { ok: true; dir: DirId; sectionId: string } | { ok: false; error: string } {
  if (!arg || arg === '~' || arg === '~/') {
    return { ok: true, dir: 'root', sectionId: 'top' }
  }
  if (arg === '..') {
    if (cwd === 'root') return { ok: true, dir: 'root', sectionId: 'top' }
    return { ok: true, dir: 'root', sectionId: 'top' }
  }
  const abs = normalizePath(arg, cwd)
  // Cannot cd into a file
  if (CASE_FILES.some((f) => f.path === abs)) {
    return { ok: false, error: `cd: ${arg}: Not a directory` }
  }
  const dir = dirFromPath(abs)
  if (!dir) return { ok: false, error: `cd: ${arg}: No such file or directory` }
  if (dir === 'root') return { ok: true, dir: 'root', sectionId: 'top' }
  return { ok: true, dir, sectionId: DIR_META[dir].sectionId }
}

export function resolveCat(
  cwd: DirId,
  arg: string,
): { ok: true; caseId: string; path: string } | { ok: false; error: string } {
  const abs = normalizePath(arg, cwd)
  const file = CASE_FILES.find(
    (f) => f.path === abs || f.name === arg || f.name === arg.replace(/^\.\//, ''),
  )
  if (!file?.caseId) {
    return { ok: false, error: `cat: ${arg}: No such file or directory` }
  }
  return { ok: true, caseId: file.caseId, path: file.path }
}

export function resolveInspect(arg: string): { ok: true; componentId: string } | { ok: false; error: string } {
  const key = aliasKey(arg.trim())
  const id = HARDWARE_ALIASES[key]
  if (!id) {
    const names = hardwareComponents.map((c) => c.shortLabel.toLowerCase()).join(', ')
    return { ok: false, error: `inspect: unknown component '${arg}'. Try: ${names}` }
  }
  return { ok: true, componentId: id }
}

export const COMMAND_NAMES = ['help', 'ls', 'cd', 'pwd', 'whoami', 'cat', 'inspect', 'clear'] as const

export function tabComplete(input: string, cwd: DirId): string | null {
  const parts = input.split(/\s+/)
  const endsWithSpace = /\s$/.test(input)

  if (parts.length === 1 && !endsWithSpace) {
    const partial = parts[0] ?? ''
    const matches = COMMAND_NAMES.filter((c) => c.startsWith(partial))
    if (matches.length === 1) return matches[0] + (matches[0] === 'pwd' || matches[0] === 'whoami' || matches[0] === 'help' || matches[0] === 'clear' ? '' : ' ')
    return null
  }

  const cmd = parts[0]
  const partial = endsWithSpace ? '' : (parts[parts.length - 1] ?? '')
  const prefix = endsWithSpace ? input : input.slice(0, input.length - partial.length)

  if (cmd === 'cd' || cmd === 'ls' || cmd === 'cat') {
    const candidates: string[] = []
    if (cwd === 'root' || partial.startsWith('~') || partial.startsWith('/')) {
      candidates.push('~', '~/hardware', '~/domains', '~/cases', '~/career', ...CASE_FILES.map((f) => f.path))
    }
    if (cwd === 'root') {
      candidates.push('hardware', 'domains', 'cases', 'career', '..')
    }
    if (cwd === 'cases') {
      candidates.push(...CASE_FILES.map((f) => f.name), '..', '~')
    }
    if (cwd !== 'root') {
      candidates.push('..', '~')
    }
    const uniq = [...new Set(candidates)]
    const matches = uniq.filter((c) => c.startsWith(partial))
    if (matches.length === 1) return prefix + matches[0]
    return null
  }

  if (cmd === 'inspect') {
    const names = hardwareComponents.flatMap((c) => [c.shortLabel.toLowerCase().replace('‑', '-'), c.id])
    const matches = [...new Set(names)].filter((c) => c.startsWith(partial.toLowerCase()))
    if (matches.length === 1) return prefix + matches[0]
    return null
  }

  return null
}
