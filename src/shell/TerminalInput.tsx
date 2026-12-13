import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from 'react'
import { formatPrompt, useShell } from './ShellContext'
import { getCompletion } from './fs'

type Props = {
  id?: string
  className?: string
  autoFocus?: boolean
  primary?: boolean
  inputRef?: RefObject<HTMLInputElement | null>
}

export function TerminalInput({ id, className = '', autoFocus, primary, inputRef }: Props) {
  const { promptPath, execute, history, registerInputFocus, cwd } = useShell()
  const [value, setValue] = useState('')
  const [histIdx, setHistIdx] = useState<number | null>(null)
  const localRef = useRef<HTMLInputElement | null>(null)
  const ref = inputRef ?? localRef
  const reactId = useId()
  const inputId = id ?? reactId

  const suggestion = useMemo(() => getCompletion(value, cwd), [value, cwd])
  const ghost = suggestion?.ghost ?? ''
  const showGhost = ghost.length > 0

  useEffect(() => {
    if (!primary) return
    registerInputFocus(() => ref.current?.focus())
    return () => registerInputFocus(null)
  }, [primary, registerInputFocus, ref])

  const acceptCompletion = () => {
    if (!suggestion) return false
    setValue(suggestion.completed)
    setHistIdx(null)
    return true
  }

  const submit = (event?: FormEvent) => {
    event?.preventDefault()
    const raw = value
    setValue('')
    setHistIdx(null)
    execute(raw)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      submit()
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (history.length === 0) return
      const next = histIdx === null ? history.length - 1 : Math.max(0, histIdx - 1)
      setHistIdx(next)
      setValue(history[next] ?? '')
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (histIdx === null) return
      if (histIdx >= history.length - 1) {
        setHistIdx(null)
        setValue('')
        return
      }
      const next = histIdx + 1
      setHistIdx(next)
      setValue(history[next] ?? '')
      return
    }
    // Tab or Right-arrow at end of input accepts the ghost completion.
    if (event.key === 'Tab') {
      if (acceptCompletion()) {
        event.preventDefault()
      }
      return
    }
    if (event.key === 'ArrowRight' && showGhost) {
      const el = ref.current
      const atEnd = !el || el.selectionStart === value.length
      if (atEnd && acceptCompletion()) {
        event.preventDefault()
      }
    }
  }

  return (
    <form
      className={`flex min-w-0 items-center gap-2 font-mono text-sm ${className}`}
      onSubmit={submit}
      aria-label="Portfolio shell"
    >
      <label htmlFor={inputId} className="shrink-0 text-accent select-none">
        {formatPrompt(promptPath)}
      </label>

      <div className="relative min-w-0 flex-1">
        {/* Ghost completion sits under the caret at the end of typed text */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden px-1 py-1 font-mono text-sm whitespace-pre"
        >
          <span className="text-transparent">{value}</span>
          {showGhost ? <span className="text-accent/40">{ghost}</span> : null}
        </div>

        <input
          ref={ref}
          id={inputId}
          type="text"
          name="command"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          autoFocus={autoFocus}
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            setHistIdx(null)
          }}
          onKeyDown={onKeyDown}
          className="focus-ring relative min-w-0 w-full rounded-sm border border-transparent bg-transparent px-1 py-1 text-text caret-accent outline-none placeholder:text-text-secondary/50 focus:border-accent/30"
          placeholder={showGhost ? undefined : 'help · ls · cat pxe.md · gui'}
          aria-label="Shell command"
          aria-autocomplete="list"
          aria-describedby={showGhost ? `${inputId}-hint` : undefined}
        />
      </div>

      {showGhost ? (
        <span
          id={`${inputId}-hint`}
          className="hidden shrink-0 items-center gap-1 font-mono text-[10px] text-text-secondary sm:inline-flex"
        >
          <kbd className="rounded border border-border bg-surface/80 px-1 py-0.5 text-accent">Tab</kbd>
          <span className="max-w-[9rem] truncate text-accent/70">{ghost}</span>
          {suggestion && suggestion.matchCount > 1 ? (
            <span className="text-text-secondary/70">· {suggestion.matchCount}</span>
          ) : null}
        </span>
      ) : null}
    </form>
  )
}
