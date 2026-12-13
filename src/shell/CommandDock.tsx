import { Terminal, X } from 'lucide-react'
import { TerminalInput } from './TerminalInput'
import { TerminalOutput } from './TerminalOutput'
import { useShell } from './ShellContext'

/**
 * GUI-only Terminal entry.
 * Opens a session panel; type `exit` (or close + use exit) to return to full-page CLI.
 */
export function CommandDock() {
  const { mode, guiTerminalOpen, setGuiTerminalOpen, promptPath, enterCli, focusInput } = useShell()

  if (mode !== 'gui') return null

  return (
    <>
      {/* Floating Terminal opener — easy on desktop and mobile */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="pointer-events-auto mx-auto flex max-w-6xl justify-end px-4 sm:px-6">
          {!guiTerminalOpen ? (
            <button
              type="button"
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-accent/50 bg-bg/95 px-4 py-3 font-mono text-sm text-accent shadow-lg backdrop-blur-md panel-glow"
              onClick={() => {
                setGuiTerminalOpen(true)
                queueMicrotask(() => focusInput())
              }}
            >
              <Terminal className="h-4 w-4" />
              Terminal
            </button>
          ) : null}
        </div>
      </div>

      {guiTerminalOpen ? (
        <div className="fixed inset-x-0 bottom-0 z-50 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:inset-x-auto md:right-6 md:bottom-6 md:w-[min(32rem,calc(100vw-2rem))]">
          <div className="mx-3 max-h-[min(70vh,32rem)] overflow-hidden rounded-xl border border-border bg-bg/95 shadow-2xl backdrop-blur-md panel-glow md:mx-0">
            <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2 font-mono text-[11px] text-text-secondary">
              <span>
                <span className="text-accent">terminal</span>
                <span className="mx-2 text-border">│</span>
                cwd {promptPath}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  className="focus-ring rounded px-2 py-1 text-accent hover:bg-accent/10"
                  onClick={() => enterCli()}
                >
                  exit
                </button>
                <button
                  type="button"
                  className="focus-ring rounded p-1 text-text-secondary hover:text-text"
                  aria-label="Close terminal panel"
                  onClick={() => setGuiTerminalOpen(false)}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="max-h-[40vh] overflow-y-auto px-3 py-2">
              <TerminalOutput maxLines={24} compact />
            </div>
            <div className="border-t border-border px-3 py-2">
              <TerminalInput primary autoFocus className="w-full" />
              <p className="mt-1.5 font-mono text-[10px] text-text-secondary">
                Type <span className="text-accent">exit</span> to return to full-page CLI.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
