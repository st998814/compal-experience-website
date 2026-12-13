import { caseStudies } from '../data/cases'
import { experienceDomains } from '../data/domains'
import { hardwareComponents } from '../data/hardware'
import { motivation } from '../data/motivation'
import { hero, profile } from '../data/profile'

/** Virtual portfolio filesystem — frontend only. */
export type DirId = 'root' | 'hardware' | 'domains' | 'cases' | 'career'

export type FsEntry = {
  name: string
  kind: 'dir' | 'file'
  path: string
  fileId?: string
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
  { name: 'hardware/', kind: 'dir', path: '~/hardware' },
  { name: 'domains/', kind: 'dir', path: '~/domains' },
  { name: 'cases/', kind: 'dir', path: '~/cases' },
  { name: 'career/', kind: 'dir', path: '~/career' },
]

/** Friendly CLI filenames for hardware components (same data as GUI / inspect). */
const HARDWARE_FILE_NAMES: Record<string, string> = {
  'cpu-gpu': 'cpu-gpu.md',
  ram: 'ram.md',
  ssd: 'ssd.md',
  bios: 'bios.md',
  network: 'wifi.md',
  io: 'io.md',
  power: 'power.md',
}

export const CASE_FILES: FsEntry[] = caseStudies.map((c) => ({
  name: `${c.id}.md`,
  kind: 'file' as const,
  path: `~/cases/${c.id}.md`,
  fileId: `case:${c.id}`,
}))

export const HARDWARE_FILES: FsEntry[] = [
  { name: 'overview.md', kind: 'file', path: '~/hardware/overview.md', fileId: 'hardware:overview' },
  ...hardwareComponents.map((c) => {
    const name = HARDWARE_FILE_NAMES[c.id] ?? `${c.id}.md`
    return {
      name,
      kind: 'file' as const,
      path: `~/hardware/${name}`,
      fileId: `hardware:${c.id}`,
    }
  }),
]

export const DOMAIN_FILES: FsEntry[] = [
  { name: 'overview.md', kind: 'file', path: '~/domains/overview.md', fileId: 'domain:overview' },
]

export const CAREER_FILES: FsEntry[] = [
  { name: 'direction.md', kind: 'file', path: '~/career/direction.md', fileId: 'career:direction' },
  {
    name: 'availability.md',
    kind: 'file',
    path: '~/career/availability.md',
    fileId: 'career:availability',
  },
]

export const ALL_FILES: FsEntry[] = [
  ...CASE_FILES,
  ...HARDWARE_FILES,
  ...DOMAIN_FILES,
  ...CAREER_FILES,
]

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
      HARDWARE_FILE_NAMES[c.id]?.replace(/\.md$/, ''),
    ].filter(Boolean) as string[]
    if (c.id === 'network') keys.push('wifi', 'wi-fi', 'wlan', 'network')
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
    const base = pathOf(cwd)
    raw = base === '~' ? `~/${raw}` : `${base}/${raw}`
  }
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

export function filesForDir(dir: DirId): FsEntry[] {
  switch (dir) {
    case 'root':
      return ROOT_DIRS
    case 'cases':
      return CASE_FILES
    case 'hardware':
      return HARDWARE_FILES
    case 'domains':
      return DOMAIN_FILES
    case 'career':
      return CAREER_FILES
  }
}

/** Shared catalog for ls listings and Tab completion. */
export function completionCandidates(cwd: DirId): string[] {
  const names = filesForDir(cwd).map((f) => f.name)
  const abs = ALL_FILES.map((f) => f.path)
  const dirs = ['~', '..', '~/hardware', '~/domains', '~/cases', '~/career', 'hardware', 'domains', 'cases', 'career']
  return [...new Set([...names, ...abs, ...dirs])]
}

export function listDir(cwd: DirId, target?: string): { ok: true; entries: FsEntry[] } | { ok: false; error: string } {
  if (!target) return { ok: true, entries: filesForDir(cwd) }

  const abs = normalizePath(target, cwd)
  if (abs === '~') return { ok: true, entries: ROOT_DIRS }
  if (abs === '~/cases') return { ok: true, entries: CASE_FILES }
  if (abs === '~/hardware') return { ok: true, entries: HARDWARE_FILES }
  if (abs === '~/domains') return { ok: true, entries: DOMAIN_FILES }
  if (abs === '~/career') return { ok: true, entries: CAREER_FILES }

  const file = findFile(cwd, target, abs)
  if (file) return { ok: true, entries: [file] }

  return { ok: false, error: `ls: cannot access '${target}': No such file or directory` }
}

function findFile(cwd: DirId, arg: string, abs?: string): FsEntry | undefined {
  const resolved = abs ?? normalizePath(arg, cwd)
  const bare = arg.replace(/^\.\//, '')
  return (
    ALL_FILES.find((f) => f.path === resolved) ||
    ALL_FILES.find((f) => f.name === bare) ||
    ALL_FILES.find((f) => f.path === `${pathOf(cwd)}/${bare}`)
  )
}

export function resolveCd(
  cwd: DirId,
  arg?: string,
): { ok: true; dir: DirId } | { ok: false; error: string } {
  if (!arg || arg === '~' || arg === '~/') {
    return { ok: true, dir: 'root' }
  }
  if (arg === '..') {
    return { ok: true, dir: 'root' }
  }
  const abs = normalizePath(arg, cwd)
  if (ALL_FILES.some((f) => f.path === abs)) {
    return { ok: false, error: `cd: ${arg}: Not a directory` }
  }
  const dir = dirFromPath(abs)
  if (!dir) return { ok: false, error: `cd: ${arg}: No such file or directory` }
  if (abs !== '~' && abs !== pathOf(dir)) {
    if (!['~/hardware', '~/domains', '~/cases', '~/career', '~'].includes(abs)) {
      const depth = abs.replace(/^~\//, '').split('/')
      if (depth.length > 1) return { ok: false, error: `cd: ${arg}: No such file or directory` }
    }
  }
  return { ok: true, dir }
}

export type CatResult =
  | { ok: true; path: string; title: string; body: string[] }
  | { ok: false; error: string }

export function resolveCat(cwd: DirId, arg: string): CatResult {
  const abs = normalizePath(arg, cwd)
  const file = findFile(cwd, arg, abs)

  if (!file?.fileId) {
    return { ok: false, error: `cat: ${arg}: No such file or directory` }
  }

  return readFile(file)
}

export function hardwareFilePath(componentId: string): string {
  const name = HARDWARE_FILE_NAMES[componentId] ?? `${componentId}.md`
  return `~/hardware/${name}`
}

export function formatHardwareBody(part: (typeof hardwareComponents)[number]): string[] {
  return [
    part.label,
    '',
    part.summary,
    '',
    '## What I did',
    ...part.whatIDid.map((item) => `- ${item}`),
    '',
    '## Tools & Technologies',
    ...part.tools.map((t) => `- ${t}`),
  ]
}

function readFile(file: FsEntry): CatResult {
  const id = file.fileId!
  if (id.startsWith('case:')) {
    const caseId = id.slice(5)
    const study = caseStudies.find((c) => c.id === caseId)
    if (!study) return { ok: false, error: `cat: ${file.path}: No such file or directory` }
    const body = [
      study.title,
      '',
      '## Problem',
      study.problem,
      '',
      '## What I did',
      ...study.whatIDid.map((item) => `- ${item}`),
      '',
      '## Evidence / handoff',
      ...study.evidence.map((item) => `- ${item}`),
    ]
    if (study.integrityNote) {
      body.push('', `Note: ${study.integrityNote}`)
    }
    return { ok: true, path: file.path, title: study.title, body }
  }

  if (id === 'hardware:overview') {
    return {
      ok: true,
      path: file.path,
      title: 'Notebook System Validation',
      body: [
        'Notebook System Validation',
        '',
        'Component notes from Compal DQA / FIT notebook system validation.',
        'Read a part with cat <file>.md or inspect <part> — both use the same content.',
        '',
        ...hardwareComponents.map((c) => {
          const name = HARDWARE_FILE_NAMES[c.id] ?? `${c.id}.md`
          return `- ${name}  ${c.shortLabel} — ${c.summary}`
        }),
      ],
    }
  }

  if (id.startsWith('hardware:')) {
    const hid = id.slice('hardware:'.length)
    const part = hardwareComponents.find((c) => c.id === hid)
    if (!part) return { ok: false, error: `cat: ${file.path}: No such file or directory` }
    return {
      ok: true,
      path: file.path,
      title: part.label,
      body: formatHardwareBody(part),
    }
  }

  if (id === 'domain:overview') {
    const body: string[] = [
      'Technical Experience Domains',
      '',
      'Six areas of day-to-day engineering work in Compal DQA / FIT.',
      '',
    ]
    for (const d of experienceDomains) {
      body.push(`## ${d.title}`, d.summary, '')
      body.push(...d.details.map((item) => `- ${item}`))
      if (d.note) body.push('', `Note: ${d.note}`)
      body.push('')
    }
    return { ok: true, path: file.path, title: 'Technical Experience Domains', body }
  }

  if (id === 'career:direction') {
    return {
      ok: true,
      path: file.path,
      title: motivation.title,
      body: [
        motivation.title,
        '',
        ...motivation.narrative,
        '',
        '## Technical interests',
        ...motivation.technicalInterests.map((i) => `- ${i}`),
        '',
        '## Open to',
        ...motivation.openTo.map((i) => `- ${i}`),
      ],
    }
  }

  if (id === 'career:availability') {
    return {
      ok: true,
      path: file.path,
      title: 'Availability',
      body: [
        'Availability',
        '',
        ...motivation.availability.map((i) => `- ${i}`),
      ],
    }
  }

  return { ok: false, error: `cat: ${file.path}: No such file or directory` }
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

export function cdTip(dir: DirId): string {
  switch (dir) {
    case 'career':
      return 'Tip: type ls to list files, or cat direction.md to read my career direction.'
    case 'domains':
      return 'Tip: type ls to list files, or cat overview.md to read all six engineering domains.'
    case 'cases':
      return 'Tip: type ls to list files, or cat pxe.md to read a case study.'
    case 'hardware':
      return 'Tip: type ls to list files, or cat overview.md / inspect ssd for component notes.'
    case 'root':
      return 'Tip: type ls to list directories, or career / experience / cases for shortcuts.'
  }
}

export const COMMAND_NAMES = [
  'help',
  'ls',
  'cd',
  'pwd',
  'whoami',
  'cat',
  'inspect',
  'career',
  'experience',
  'cases',
  'clear',
  'gui',
  'exit',
] as const

function longestCommonPrefix(values: string[]): string {
  if (values.length === 0) return ''
  let prefix = values[0] ?? ''
  for (const value of values.slice(1)) {
    while (!value.startsWith(prefix)) {
      prefix = prefix.slice(0, -1)
      if (!prefix) return ''
    }
  }
  return prefix
}

export type CompletionResult = {
  /** Full input after accepting the suggestion */
  completed: string
  /** Trailing text shown as a ghost indicator after the caret */
  ghost: string
  /** How many candidates share this completion */
  matchCount: number
}

/**
 * Live autocomplete preview + Tab target.
 * Returns null when there is nothing useful to suggest.
 */
export function getCompletion(input: string, cwd: DirId): CompletionResult | null {
  if (!input.trim()) return null

  const parts = input.split(/\s+/)
  const endsWithSpace = /\s$/.test(input)

  if (parts.length === 1 && !endsWithSpace) {
    const partial = parts[0] ?? ''
    if (!partial) return null
    const matches = COMMAND_NAMES.filter((c) => c.startsWith(partial))
    if (matches.length === 0) return null
    const alone = new Set([
      'pwd',
      'whoami',
      'help',
      'clear',
      'gui',
      'exit',
      'career',
      'experience',
      'cases',
    ])
    if (matches.length === 1) {
      const completed = matches[0] + (alone.has(matches[0]) ? '' : ' ')
      if (completed === input) return null
      return {
        completed,
        ghost: completed.slice(input.length),
        matchCount: 1,
      }
    }
    const common = longestCommonPrefix([...matches])
    if (common.length <= partial.length) return null
    return {
      completed: common,
      ghost: common.slice(partial.length),
      matchCount: matches.length,
    }
  }

  const cmd = parts[0]
  const partial = endsWithSpace ? '' : (parts[parts.length - 1] ?? '')
  const prefix = endsWithSpace ? input : input.slice(0, input.length - partial.length)

  // Empty partial after space — no ghost until the user starts typing the argument.
  if (!partial) return null

  if (cmd === 'cd' || cmd === 'ls' || cmd === 'cat') {
    const candidates = completionCandidates(cwd)
    // Prefer local filenames over absolute paths when both match.
    const local = filesForDir(cwd)
      .map((f) => f.name)
      .filter((c) => c.startsWith(partial))
    const matches = (local.length > 0 ? local : candidates.filter((c) => c.startsWith(partial))).sort(
      (a, b) => a.length - b.length || a.localeCompare(b),
    )
    if (matches.length === 0) return null
    if (matches.length === 1) {
      const completed = prefix + matches[0]
      if (completed === input) return null
      return {
        completed,
        ghost: completed.slice(input.length),
        matchCount: 1,
      }
    }
    const common = longestCommonPrefix(matches)
    if (common.length <= partial.length) return null
    const completed = prefix + common
    return {
      completed,
      ghost: completed.slice(input.length),
      matchCount: matches.length,
    }
  }

  if (cmd === 'inspect') {
    const names = [
      ...new Set(
        hardwareComponents.flatMap((c) =>
          [aliasKey(c.shortLabel), c.id, HARDWARE_FILE_NAMES[c.id]?.replace(/\.md$/, '') ?? ''].filter(
            Boolean,
          ),
        ),
      ),
    ]
    const key = aliasKey(partial)
    const matches = names.filter((c) => c.startsWith(key)).sort()
    if (matches.length === 0) return null
    if (matches.length === 1) {
      const completed = prefix + matches[0]
      if (completed === input) return null
      return {
        completed,
        ghost: completed.slice(input.length),
        matchCount: 1,
      }
    }
    const common = longestCommonPrefix(matches)
    if (common.length <= key.length) return null
    const completed = prefix + common
    return {
      completed,
      ghost: completed.slice(input.length),
      matchCount: matches.length,
    }
  }

  return null
}

export function tabComplete(input: string, cwd: DirId): string | null {
  return getCompletion(input, cwd)?.completed ?? null
}

/** Shortcut: engineering experience summary from shared profile + domains data. */
export function experienceSummaryBody(): string[] {
  const body: string[] = [
    'Engineering experience summary',
    '',
    `${profile.name} · ${profile.position}, ${profile.company}`,
    `${profile.department} / ${profile.team} · ${profile.period}`,
    profile.education,
    '',
    ...hero.highlights.map((h) => `- ${h}`),
    '',
    'Domains',
    ...experienceDomains.map((d) => `- ${d.title}: ${d.summary}`),
  ]
  return body
}

export function careerShortcutBody(): string[] {
  return [
    motivation.title,
    '',
    ...motivation.narrative,
    '',
    '## Technical interests',
    ...motivation.technicalInterests.map((i) => `- ${i}`),
    '',
    '## Open to',
    ...motivation.openTo.map((i) => `- ${i}`),
    '',
    '## Availability',
    ...motivation.availability.map((i) => `- ${i}`),
  ]
}

export function casesShortcutBody(): string[] {
  return [
    'Engineering Case Studies',
    '',
    'Valid cat commands:',
    ...caseStudies.map((c) => `- cat ~/cases/${c.id}.md  — ${c.title}`),
    '',
    'From ~/cases you can also use: cat pxe.md',
  ]
}
