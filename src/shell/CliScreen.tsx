import { useEffect, useRef } from 'react'
import { TerminalInput } from './TerminalInput'
import { TerminalOutput } from './TerminalOutput'
import { formatPrompt, useShell } from './ShellContext'

/** Full-page Linux-style terminal — the default portfolio entry. */
export function CliScreen() {
  const { promptPath, lines } = useShell()
  const bottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'nearest' })
  }, [lines])

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text">
      <header className="shrink-0 border-b border-border px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 font-mono text-xs text-text-secondary">
          <span>
            <span className="text-accent">steven@portfolio</span>
            <span className="mx-2 text-border">·</span>
            <span>CLI</span>
          </span>
          <span className="truncate">{formatPrompt(promptPath)}</span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex-1 overflow-y-auto">
          <TerminalOutput />
          <div ref={bottomRef} aria-hidden className="h-px" />
        </div>
        <div className="sticky bottom-0 mt-4 border-t border-border bg-bg pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <TerminalInput primary autoFocus className="w-full" />
        </div>
      </main>
    </div>
  )
}
