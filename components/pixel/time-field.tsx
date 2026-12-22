'use client'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Icon } from './icon'
import { Field, wire, type FieldProps } from './input'
import { useHold } from './motion'
import { place, useFollow } from './place'

export type TimeFieldProps = FieldProps & {
  /** A time as 18:30, or an empty string for none. */
  value: string
  onValueChange: (value: string) => void
  /** First and last time that can be chosen, written the same way. */
  min?: string
  max?: string
  /** Minutes between the choices in the panel. Any minute can still be typed. */
  step?: number
  /** Decides between 6:30 PM and 18:30 in the panel. The reader's own if left out. */
  locale?: string
  name?: string
  required?: boolean
  disabled?: boolean
}
const two = (n: number) => String(n).padStart(2, '0')

/** One group of keys with a single tab stop. */
function Keys({ title, wide, now, keys, onPick }: { title: string; wide: number; now: number; keys: { n: number; text: string; name: string; off: boolean }[]; onPick: (n: number) => void }) {
  const on = keys.some((k) => k.n === now && !k.off) ? now : keys.find((k) => !k.off)?.n
  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const by = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: wide, ArrowUp: -wide }[e.key]; if (!by) return
    e.preventDefault()
    const all = [...e.currentTarget.querySelectorAll('button')]
    for (let i = all.indexOf(document.activeElement as HTMLButtonElement) + by; all[i]; i += by) if (!all[i].disabled) { all[i].focus(); break }
  }
  return (
    <div role="group" aria-label={title} className="px-time-keys" style={{ gridTemplateColumns: `repeat(${wide}, minmax(0, 1fr))` }} onKeyDown={onKeyDown}>
      {keys.map((k) => <button key={k.n} type="button" className="px-pickable" aria-label={k.name} aria-pressed={k.n === now} disabled={k.off} tabIndex={k.n === on ? 0 : -1} onClick={() => onPick(k.n)}>{k.text}</button>)}
    </div>
  )
}

/** Type a time, or pick the hour and then the minutes. */
export function TimeField({ label, hideLabel, hint, error, value, onValueChange, min = '00:00', max = '23:59', step = 5, locale, ...rest }: TimeFieldProps) {
  const id = useId(), f = { label, hideLabel, hint, error }
  const button = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false), shown = useHold(open, true)
  useFollow(open, button, panel, { align: 'end', gap: 8 })
  const h = value ? +value.slice(0, 2) : -1, m = value ? +value.slice(3, 5) : -1
  const fits = (hour: number, minute: number) => { const t = `${two(hour)}:${two(minute)}`; return t >= min && t <= max }
  const minutes = Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step)
  function hour(n: number) { const keep = m >= 0 && fits(n, m) ? m : minutes.find((x) => fits(n, x)) ?? +(n === +min.slice(0, 2) ? min : max).slice(3, 5); onValueChange(`${two(n)}:${two(keep)}`) }
  function shut() { panel.current?.hidePopover(); button.current?.focus() }
  function body() {
    const half = new Intl.DateTimeFormat(locale, { hour: 'numeric' }).resolvedOptions().hour12, late = h >= 12
    const inHour = (n: number) => `${two(n)}:59` >= min && `${two(n)}:00` <= max
    const hours = half ? Array.from({ length: 12 }, (_, i) => i + (late ? 12 : 0)) : Array.from({ length: 24 }, (_, i) => i)
    const named = (n: number) => (half ? `${n % 12 || 12} ${n < 12 ? 'AM' : 'PM'}` : `${two(n)} o’clock`)
    return (
      <div className="px-time">
        <p>Hour</p>
        <Keys title="Hour" wide={6} now={h} onPick={hour} keys={hours.map((n) => ({ n, text: half ? String(n % 12 || 12) : two(n), name: named(n), off: !inHour(n) }))} />
        {half && <Keys title="Half of the day" wide={2} now={h < 0 ? -1 : late ? 12 : 0} onPick={(n) => hour((h < 0 ? 9 : h % 12) + n)} keys={[0, 12].map((n) => ({ n, text: n ? 'PM' : 'AM', name: n ? 'PM, afternoon' : 'AM, morning', off: !Array.from({ length: 12 }, (_, i) => i + n).some(inHour) }))} />}
        <p>Minutes</p>
        <Keys title="Minutes" wide={6} now={m} onPick={(n) => { onValueChange(`${two(h < 0 ? 9 : h)}:${two(n)}`); shut() }} keys={minutes.map((n) => ({ n, text: two(n), name: `${two(n)} minutes past`, off: !fits(h < 0 ? 9 : h, n) }))} />
      </div>
    )
  }
  return (
    <>
      <Field {...f} id={id} end={<button ref={button} type="button" className="px-icon-btn px-field-btn" aria-label={`Open the clock for ${label}`} aria-haspopup="dialog" aria-expanded={open} popoverTarget={`${id}c`} disabled={rest.disabled}><Icon name="clock" active={open} /></button>}>
        <input {...rest} {...wire(id, f)} type="time" className="px-date" min={min} max={max} value={value} onChange={(e) => onValueChange(e.target.value)} />
      </Field>
      <div ref={panel} id={`${id}c`} popover="auto" role="dialog" aria-label={label} className="px-menu px-pop" data-scroll
        onToggle={(e) => { const now = e.newState === 'open'; setOpen(now); if (now) { place(button.current!, panel.current!, { align: 'end', gap: 8 }); setTimeout(() => panel.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus()) } }}>
        <div className="px-pop-in" inert={!open}>{shown && body()}</div>
      </div>
    </>
  )
}
