'use client'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Icon } from './icon'
import { Field, wire, type FieldProps } from './input'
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

// Days are counted in UTC, so a clock change never skips or repeats one.
const DAY = 864e5
const read = (iso: string) => new Date(`${iso}T00:00Z`)
const write = (d: Date) => d.toISOString().slice(0, 10)
const add = (iso: string, days: number) => write(new Date(+read(iso) + days * DAY))
function addMonths(iso: string, n: number) {
  const d = read(iso), day = d.getUTCDate()
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n)
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()
  d.setUTCDate(Math.min(day, last))
  return write(d)
}
function today() { const d = new Date(); return write(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))) }
function firstDay(locale: string) {
  try { const l = new Intl.Locale(locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } }; return (l.getWeekInfo?.() ?? l.weekInfo)?.firstDay ?? 1 } catch { return 1 }
}

function Calendar({ value, min, max, locale = navigator.language, weekStart, onPick }: Pick<DateFieldProps, 'value' | 'min' | 'max' | 'locale' | 'weekStart'> & { onPick: (iso: string) => void }) {
  const clamp = (iso: string) => (min && iso < min ? min : max && iso > max ? max : iso)
  const now = today()
  const [at, setAt] = useState(() => clamp(value || now))
  const grid = useRef<HTMLTableElement>(null)
  const follow = useRef(true) // move focus with the day, but not when a month arrow was pressed
  useEffect(() => { if (follow.current) grid.current!.querySelector<HTMLElement>('[tabindex="0"]')?.focus() }, [at])

  const say = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { ...o, timeZone: 'UTC' })
  const name = say({ month: 'long', year: 'numeric' }), long = say({ dateStyle: 'full' }), num = say({ day: 'numeric' }), wide = say({ weekday: 'long' }), short = say({ weekday: 'short' })
  const start = weekStart ?? firstDay(locale)
  const first = `${at.slice(0, 7)}-01`
  const from = add(first, -((read(first).getUTCDay() - (start % 7) + 7) % 7))
  const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => add(from, w * 7 + d)))
  const off = (iso: string) => iso !== clamp(iso)
  const go = (iso: string, focus: boolean) => { follow.current = focus; setAt(clamp(iso)) }

  function onKeyDown(e: KeyboardEvent) {
    const place = (read(at).getUTCDay() - (start % 7) + 7) % 7, rtl = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const to = { ArrowLeft: () => add(at, -rtl), ArrowRight: () => add(at, rtl), ArrowUp: () => add(at, -7), ArrowDown: () => add(at, 7), Home: () => add(at, -place), End: () => add(at, 6 - place),
      PageUp: () => addMonths(at, e.shiftKey ? -12 : -1), PageDown: () => addMonths(at, e.shiftKey ? 12 : 1) }[e.key]
    if (to) { e.preventDefault(); go(to(), true) }
  }
  const back = !!min && add(first, -1) < min, next = !!max && addMonths(first, 1) > max
  return (
    <div className="px-cal">
      <header><button type="button" className="px-icon-btn" aria-label="Previous month" disabled={back} onClick={() => go(addMonths(at, -1), false)}><Icon name="left" /></button>
        <b aria-live="polite">{name.format(read(at))}</b>
        <button type="button" className="px-icon-btn" aria-label="Next month" disabled={next} onClick={() => go(addMonths(at, 1), false)}><Icon name="right" /></button></header>
      <table ref={grid} role="grid" aria-label={name.format(read(at))} onKeyDown={onKeyDown}>
        <thead><tr>{weeks[0].map((d) => <th key={d} scope="col" abbr={wide.format(read(d))}>{short.format(read(d)).slice(0, 3)}</th>)}</tr></thead>
        <tbody>{weeks.map((week) => <tr key={week[0]}>{week.map((d) => (
          <td key={d} role="gridcell" aria-selected={d === value}>
            <button type="button" className="px-day" tabIndex={d === at ? 0 : -1} data-other={d.slice(0, 7) !== at.slice(0, 7) || undefined} aria-current={d === now ? 'date' : undefined} aria-pressed={d === value} aria-label={long.format(read(d))} disabled={off(d)} onClick={() => onPick(d)}>{num.format(read(d))}</button>
          </td>))}</tr>)}</tbody>
      </table>
      <footer><button type="button" className="px-menu-btn" disabled={off(now)} onClick={() => onPick(now)}>Today</button>{value && <button type="button" className="px-menu-btn" onClick={() => onPick('')}>Clear</button>}</footer>
    </div>
  )
}

/** Type a date, or pick it from a calendar. */
export function DateField({ label, hideLabel, hint, error, value, onValueChange, min, max, locale, weekStart, ...rest }: DateFieldProps) {
  const id = useId()
  const button = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  useFollow(open, button, panel, { align: 'end', gap: 8 })
  const f = { label, hideLabel, hint, error }
  return (
    <>
      <Field {...f} id={id} end={<button ref={button} type="button" className="px-icon-btn px-field-btn" aria-label={`Open the calendar for ${label}`} aria-haspopup="dialog" aria-expanded={open} popoverTarget={`${id}c`} disabled={rest.disabled}><Icon name="calendar" active={open} /></button>}>
        <input {...rest} {...wire(id, f)} type="date" className="px-date" min={min} max={max} value={value} onChange={(e) => onValueChange(e.target.value)} />
      </Field>
      <div ref={panel} id={`${id}c`} popover="auto" role="dialog" aria-label={label} className="px-menu px-pop" data-scroll
        onToggle={(e) => { const now = e.newState === 'open'; setOpen(now); if (now) place(button.current!, panel.current!, { align: 'end', gap: 8 }) }}>
        <div className="px-pop-in">{open && <Calendar {...{ min, max, locale, weekStart }} value={/^\d{4}-/.test(value) ? value : ''} onPick={(d) => { onValueChange(d); panel.current?.hidePopover(); button.current?.focus() }} />}</div>
      </div>
    </>
  )
}
