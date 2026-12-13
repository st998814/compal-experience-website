import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type RefObject,
} from 'react'
import { formatPrompt, useShell } from './ShellContext'

type Props = {
  id?: string
  className?: string
  autoFocus?: boolean
  primary?: boolean
  inputRef?: RefObject<HTMLInputElement | null>
}

export function TerminalInput({ id, className = '', autoFocus, primary, inputRef }: Props) {
  const { promptPath, execute, complete, history, registerInputFocus } = useShell()
  const [value, setValue] = useState('')
  const [histIdx, setHistIdx] = useState<number | null>(null)
  const localRef = useRef<HTMLInputElement | null>(null)
  const ref = inputRef ?? localRef
  const reactId = useId()
  const inputId = id ?? reactId

  useEffect(() => {
    if (!primary) return
    registerInputFocus(() => ref.current?.focus())
    return () => registerInputFocus(null)
  }, [primary, registerInputFocus, ref])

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
    if (event.key === 'Tab') {
      const suggestion = complete(value)
      if (suggestion != null) {
        event.preventDefault()
        setValue(suggestion)
        setHistIdx(null)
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
        className="focus-ring min-w-0 flex-1 rounded-sm border border-transparent bg-transparent px-1 py-1 text-text caret-accent outline-none placeholder:text-text-secondary/50 focus:border-accent/30"
        placeholder="help · ls · cat pxe.md · startx"
        aria-label="Shell command"
      />
    </form>
  )
}
