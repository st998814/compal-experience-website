import { motion, useReducedMotion } from 'motion/react'
import { formatPrompt, useShell, type OutputLine, type OutputSegment } from './ShellContext'

function SegmentView({ segment }: { segment: OutputSegment }) {
  const { runAction } = useShell()
  if (segment.type === 'link') {
    return (
      <button
        type="button"
        className="font-mono text-accent underline decoration-accent/40 underline-offset-2 transition hover:decoration-accent"
        onClick={() => runAction(segment.action)}
      >
        {segment.text}
      </button>
    )
  }
  const tone =
    segment.tone === 'error'
      ? 'text-red-300'
      : segment.tone === 'accent' || segment.tone === 'art'
        ? 'text-accent'
        : segment.tone === 'muted'
          ? 'text-text-secondary'
          : 'text-text'
  return <span className={tone}>{segment.text}</span>
}

function LineView({ line }: { line: OutputLine }) {
  if (line.kind === 'input') {
    return (
      <div className="font-mono text-sm leading-relaxed">
        <span className="text-accent">{formatPrompt(line.prompt ?? '~')}</span>{' '}
        <span className="text-text">{line.command}</span>
      </div>
    )
  }

  const isArt = line.segments?.some((s) => s.type === 'text' && s.tone === 'art')

  return (
    <div
      className={`font-mono whitespace-pre ${
        isArt ? 'text-[10px] leading-[1.15] tracking-tight sm:text-xs sm:leading-[1.2]' : 'text-sm leading-relaxed whitespace-pre-wrap'
      }`}
    >
      {(line.segments ?? []).map((seg, i) => (
        <SegmentView key={i} segment={seg} />
      ))}
    </div>
  )
}

type Props = {
  className?: string
  maxLines?: number
  compact?: boolean
}

export function TerminalOutput({ className = '', maxLines, compact }: Props) {
  const { lines } = useShell()
  const reduce = useReducedMotion()
  const visible = maxLines ? lines.slice(-maxLines) : lines

  return (
    <div
      className={`space-y-0.5 select-text ${compact ? '' : 'min-h-[4.5rem]'} ${className}`}
      aria-live="polite"
      role="log"
    >
      {visible.map((line) =>
        reduce ? (
          <LineView key={line.id} line={line} />
        ) : (
          <motion.div
            key={line.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
          >
            <LineView line={line} />
          </motion.div>
        ),
      )}
    </div>
  )
}
