'use client'
import { useId, useRef, useState } from 'react'
import { Calendar, today } from './calendar'
import { Icon } from './icon'
import { Field, wire, type FieldProps } from './input'
import { useHold } from './motion'
import { place, useFollow } from './place'

export type DateFieldProps = FieldProps & {
  /** A day as 2026-12-24, or an empty string for none. */
  value: string
  onValueChange: (value: string) => void
  /** First and last day that can be chosen, written the same way. */
  min?: string
  max?: string
  /** Language of the calendar. The reader's own if left out. */
  locale?: string
  /** 1 is Monday, 7 is Sunday. Follows the language if left out. */
  weekStart?: number
  name?: string
  required?: boolean
  disabled?: boolean
}

/** Type a date, or pick it from a calendar. */
export function DateField({ label, hideLabel, hint, error, value, onValueChange, min, max, locale, weekStart, ...rest }: DateFieldProps) {
  const id = useId()
  const button = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const shown = useHold(open, true) // stays drawn while the panel leaves
  useFollow(open, button, panel, { align: 'end', gap: 8 })
  const f = { label, hideLabel, hint, error }
  function pick(day: string) { onValueChange(day); panel.current?.hidePopover(); button.current?.focus() }
  return (
    <>
      <Field {...f} id={id} end={<button ref={button} type="button" className="px-icon-btn px-field-btn" aria-label={`Open the calendar for ${label}`} aria-haspopup="dialog" aria-expanded={open} popoverTarget={`${id}c`} disabled={rest.disabled}><Icon name="calendar" active={open} /></button>}>
        <input {...rest} {...wire(id, f)} type="date" className="px-date" min={min} max={max} value={value} onChange={(e) => onValueChange(e.target.value)} />
      </Field>
      <div ref={panel} id={`${id}c`} popover="auto" role="dialog" aria-label={label} className="px-menu px-pop" data-scroll
        onToggle={(e) => { const now = e.newState === 'open'; setOpen(now); if (now) place(button.current!, panel.current!, { align: 'end', gap: 8 }) }}>
        <div className="px-pop-in" inert={!open}>{shown && <Calendar {...{ min, max, locale, weekStart }} from={value} to={value} onPick={pick}
          footer={<><button type="button" className="px-menu-btn" disabled={!!(min && today() < min) || !!(max && today() > max)} onClick={() => pick(today())}>Today</button>{value && <button type="button" className="px-menu-btn" onClick={() => pick('')}>Clear</button>}</>} />}</div>
      </div>
    </>
  )
}
