import { Terminal, X } from 'lucide-react'
import { ROOT_DIRS } from './fs'
import { TerminalInput } from './TerminalInput'
import { TerminalOutput } from './TerminalOutput'
import { useShell } from './ShellContext'

/** Desktop: persistent slim command bar. Mobile: dirs + Help; input on demand. */
export function CommandDock() {
  const { runAction, mobileInputOpen, setMobileInputOpen, promptPath } = useShell()

  return (
    <>
      {/* Desktop dock */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 hidden pb-[max(0.75rem,env(safe-area-inset-bottom))] md:block">
        <div className="pointer-events-auto mx-auto max-w-6xl px-4 sm:px-6">
          <div className="rounded-xl border border-border bg-bg/90 shadow-[0_-12px_40px_-24px_rgba(0,0,0,0.85)] backdrop-blur-md panel-glow">
            <div className="flex items-center gap-3 border-b border-border/70 px-3 py-1.5 font-mono text-[11px] text-text-secondary">
              <span className="text-accent">shell</span>
              <span className="text-border">│</span>
              <span>cwd {promptPath}</span>
              <span className="ml-auto hidden sm:inline">Enter ↵ · Tab complete · ↑↓ history</span>
            </div>
            <div className="px-3 py-2">
              <TerminalInput primary className="w-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile quick dirs + optional input */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 md:hidden pb-[max(0.5rem,env(safe-area-inset-bottom))]">
        <div className="pointer-events-auto mx-auto max-w-lg px-3">
          {mobileInputOpen ? (
            <div className="mb-2 max-h-[40vh] overflow-y-auto rounded-xl border border-border bg-bg/95 p-3 shadow-lg backdrop-blur-md">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[11px] text-accent">shell · {promptPath}</span>
                <button
                  type="button"
                  className="focus-ring rounded p-1 text-text-secondary"
                  aria-label="Close command input"
                  onClick={() => setMobileInputOpen(false)}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <TerminalOutput maxLines={8} compact className="mb-2 max-h-28 overflow-y-auto" />
              <TerminalInput primary autoFocus />
            </div>
          ) : null}

          <div className="rounded-xl border border-border bg-bg/90 px-2 py-2 shadow-lg backdrop-blur-md">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                className="focus-ring rounded-md border border-border px-2 py-1.5 font-mono text-[11px] text-text-secondary"
                onClick={() => runAction({ type: 'run', command: 'cd ~' })}
              >
                ~/
              </button>
              {ROOT_DIRS.map((d) => (
                <button
                  key={d.path}
                  type="button"
                  className="focus-ring rounded-md border border-border bg-surface/80 px-2 py-1.5 font-mono text-[11px] text-accent"
                  onClick={() => runAction({ type: 'cd', path: d.path })}
                >
                  {d.name}
                </button>
              ))}
              <button
                type="button"
                className="focus-ring ml-auto inline-flex items-center gap-1 rounded-md border border-accent/40 bg-accent/10 px-2.5 py-1.5 font-mono text-[11px] text-accent"
                onClick={() => {
                  setMobileInputOpen(true)
                  // Defer so the panel mounts before appending help output
                  window.setTimeout(() => runAction({ type: 'help' }), 0)
                }}
              >
                <Terminal className="h-3.5 w-3.5" />
                Help
              </button>
              <button
                type="button"
                className="focus-ring rounded-md border border-border px-2 py-1.5 font-mono text-[11px] text-text-secondary"
                onClick={() => setMobileInputOpen(!mobileInputOpen)}
                aria-expanded={mobileInputOpen}
              >
                {mobileInputOpen ? 'Hide' : 'Cmd'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
