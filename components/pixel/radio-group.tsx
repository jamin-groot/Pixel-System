'use client'
import { useId, type ReactNode } from 'react'
import { Icon } from './icon'

export type RadioGroupProps<T extends string = string> = {
  /** Asks the question. */
  label: string
  options: { value: T; label: string; hint?: ReactNode; disabled?: boolean }[]
  value: T | null
  onValueChange: (value: T) => void
  /** For sending with a form. */
  name?: string
  required?: boolean
  hint?: ReactNode
  error?: ReactNode
}

export function RadioGroup<T extends string>({ label, options, value, onValueChange, name, required, hint, error }: RadioGroupProps<T>) {
  const id = useId()
  return (
    <fieldset className="px-radios" data-error={error ? '' : undefined} aria-describedby={error || hint ? `${id}n` : undefined}>
      <legend>{label}</legend>
      {options.map((o, i) => (
        <label key={o.value} className="px-check px-radio">
          <input type="radio" name={name ?? id} value={o.value} checked={o.value === value} required={required} disabled={o.disabled} aria-describedby={o.hint ? `${id}${i}` : undefined} onChange={() => onValueChange(o.value)} />
          <span className="px-check-box" aria-hidden />
          <span>{o.label}{o.hint && <small id={`${id}${i}`}>{o.hint}</small>}</span>
        </label>
      ))}
      {(error || hint) && <p id={`${id}n`}>{error && <Icon name="warning" scale={1} />}{error || hint}</p>}
    </fieldset>
  )
}
