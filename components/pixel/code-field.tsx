'use client'
import { useId, useState } from 'react'
import { Icon } from './icon'
import { wire, type FieldProps } from './input'

export type CodeFieldProps = FieldProps & {
  value: string
  onValueChange: (value: string) => void
  /** Called once, when the last one is filled in. */
  onComplete?: (value: string) => void
  length?: number
  /** Allows letters too, and makes them capitals. */
  letters?: boolean
  /** Turns the boxes green. */
  done?: boolean
  name?: string
  disabled?: boolean
}

/** A code from a message. One real field lies over the boxes, so pasting and the phone's own suggestion work. */
export function CodeField({ label, hideLabel, hint, error, value, onValueChange, onComplete, length = 6, letters, done, ...rest }: CodeFieldProps) {
  const id = useId(), [here, setHere] = useState(false), at = Math.min(value.length, length - 1)
  function change(text: string) {
    const next = (letters ? text.toUpperCase().replace(/[^A-Z0-9]/g, '') : text.replace(/\D/g, '')).slice(0, length)
    if (next === value) return
    onValueChange(next)
    if (next.length === length) onComplete?.(next)
  }
  return (
    <div className="px-field px-code" data-error={error ? '' : undefined} data-done={done || undefined}>
      <label htmlFor={id} className={hideLabel ? 'px-hidden' : undefined}>{label}</label>
      <div className="px-code-row" key={error ? 'wrong' : 'fine'} data-half={length % 2 === 0 && length > 4 ? '' : undefined}>
        {Array.from({ length }, (_, i) => <span key={i} aria-hidden data-at={(here && !rest.disabled && !done && i === at) || undefined} data-mid={(length > 4 && length % 2 === 0 && i === length / 2) || undefined} style={{ animationDelay: `${i * 50}ms` }}>{value[i] ? <b key={value[i]}>{value[i]}</b> : here && !done && i === at && <i className="px-caret" />}</span>)}
      </div>
      <input {...rest} {...wire(id, { label, error, hint })} value={value} maxLength={length + 8} inputMode={letters ? 'text' : 'numeric'} autoComplete="one-time-code" autoCapitalize={letters ? 'characters' : undefined} spellCheck={false}
        onChange={(e) => change(e.target.value)} onFocus={() => setHere(true)} onBlur={() => setHere(false)}
        onSelect={(e) => { const el = e.currentTarget, end = el.value.length; if (el.selectionStart !== end && el.selectionStart === el.selectionEnd) el.setSelectionRange(end, end) }} />
      {(error || hint) && <p id={`${id}n`}>{error && <Icon name="warning" scale={1} />}{error || hint}</p>}
    </div>
  )
}
