'use client'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Icon } from './icon'
import { Field, wire, type FieldProps } from './input'

export type NumberFieldProps = FieldProps & {
  /** Null while it is empty. */
  value: number | null
  onValueChange: (value: number | null) => void
  min?: number
  max?: number
  /** How far one press goes. Also sets how many decimals are kept. */
  step?: number
  /** Shown after the number, such as kg. */
  unit?: string
  name?: string
  required?: boolean
  disabled?: boolean
}

/** Type a number, press the keys at the side, or hold one down to go faster. */
export function NumberField({ label, hideLabel, hint, error, value, onValueChange, min = -Infinity, max = Infinity, step = 1, unit, ...rest }: NumberFieldProps) {
  const id = useId(), f = { label, hideLabel, hint, error }
  const [draft, setDraft] = useState<string | null>(null)
  const latest = useRef(value), timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => { latest.current = value })
  useEffect(() => () => clearTimeout(timer.current), [])
  const digits = (String(step).split('.')[1] ?? '').length
  const tidy = (n: number) => Math.min(max, Math.max(min, +n.toFixed(Math.max(digits, 0))))
  function set(n: number | null) { latest.current = n; setDraft(null); onValueChange(n) }
  function move(by: number) { const from = latest.current; set(tidy(from === null ? (by > 0 ? Math.max(0, min) : Math.min(0, max)) : from + by * step)) }
  function type(text: string) {
    setDraft(text)
    const n = text.trim() === '' ? null : Number(text.trim().replace(',', '.'))
    if (n === null || (!Number.isNaN(n) && n >= min && n <= max)) { latest.current = n; onValueChange(n) }
  }
  function settle() { if (draft === null) return; const n = Number(draft.trim().replace(',', '.')); if (draft.trim() === '') set(null); else if (Number.isNaN(n)) setDraft(null); else set(tidy(n)) }
  function onKeyDown(e: KeyboardEvent) {
    const by = { ArrowUp: e.shiftKey ? 10 : 1, ArrowDown: e.shiftKey ? -10 : -1, PageUp: 10, PageDown: -10 }[e.key]
    if (by) { e.preventDefault(); move(by) } else if (e.key === 'Enter') settle()
  }
  // Held down, it waits, then goes faster and faster.
  function hold(e: PointerEvent<HTMLButtonElement>, by: number) {
    if (e.button) return
    e.currentTarget.setPointerCapture(e.pointerId)
    let gap = 160
    const again = () => { move(by); gap = Math.max(35, gap * .88); timer.current = setTimeout(again, gap) }
    move(by); timer.current = setTimeout(again, 420)
  }
  const free = () => clearTimeout(timer.current)
  const key = (by: number, name: 'plus' | 'minus') => (
    <button type="button" className="px-icon-btn" tabIndex={-1} aria-label={`${by > 0 ? 'More' : 'Less'}: ${label}`} disabled={rest.disabled || (value !== null && (by > 0 ? value >= max : value <= min))}
      onPointerDown={(e) => hold(e, by)} onPointerUp={free} onPointerCancel={free} onLostPointerCapture={free} onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => { if (e.detail === 0) move(by) }}><Icon name={name} scale={1} /></button>
  )
  return (
    <Field {...f} id={id} end={<span className="px-number-keys">{unit && <span aria-hidden>{unit}</span>}{key(-1, 'minus')}{key(1, 'plus')}</span>}>
      <input {...rest} {...wire(id, f)} className="px-number" type="text" inputMode={min < 0 ? undefined : digits ? 'decimal' : 'numeric'} autoComplete="off" role="spinbutton"
        aria-valuenow={value ?? undefined} aria-valuemin={Number.isFinite(min) ? min : undefined} aria-valuemax={Number.isFinite(max) ? max : undefined} aria-valuetext={value === null ? 'Empty' : unit ? `${value} ${unit}` : undefined}
        value={draft ?? (value === null ? '' : value.toFixed(digits))} onChange={(e) => type(e.target.value)} onBlur={settle} onKeyDown={onKeyDown} />
    </Field>
  )
}
