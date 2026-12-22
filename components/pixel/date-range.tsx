'use client'
import { useId, useRef, useState, useSyncExternalStore } from 'react'
import { add, addMonths, Calendar, read, today as readerToday } from './calendar'
import { Icon } from './icon'
import { Field, wire, type FieldProps } from './input'
import { useHold } from './motion'
import { place, useFollow } from './place'

/** First and last day, both included, written as 2026-12-24. */
export type Range = { from: string; to: string }

export type DateRangeProps = FieldProps & {
  value: Range | null
  onValueChange: (value: Range | null) => void
  /** First and last day that can be chosen. */
  min?: string
  max?: string
  /** Shortcuts under the calendar. Pass an empty list for none. */
  shortcuts?: { label: string; range: (today: string) => Range }[]
  /** The day shortcuts count from. The reader's own today if left out. */
  today?: string
  placeholder?: string
  locale?: string
  weekStart?: number
  /** For sending with a form, as name-from and name-to. */
  name?: string
  disabled?: boolean
}

const last = (n: number) => ({ label: `Last ${n} days`, range: (t: string) => ({ from: add(t, 1 - n), to: t }) })
const usual: NonNullable<DateRangeProps['shortcuts']> = [last(7), last(30), last(90),
  { label: 'This month', range: (t) => ({ from: `${t.slice(0, 7)}-01`, to: t }) },
  { label: 'Last month', range: (t) => { const first = `${t.slice(0, 7)}-01`; return { from: addMonths(first, -1), to: add(first, -1) } } }]

const never = () => () => {}
const phone = '(max-width: 640px)'
const watch = (f: () => void) => { const m = matchMedia(phone); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }

/** A first and last day, from shortcuts, a calendar or the keyboard. */
export function DateRange({ label, hideLabel, hint, error, value, onValueChange, min, max, shortcuts = usual, today, placeholder = 'Any time', locale, weekStart, name, disabled }: DateRangeProps) {
  const id = useId()
  const button = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const shown = useHold(open, true) // stays drawn while the panel leaves
  const [anchor, setAnchor] = useState<string>() // the first press of two
  const [side, setSide] = useState<'from' | 'to'>() // the end being changed, once its field is pressed
  const [ends, setEnds] = useState<Range>({ from: '', to: '' }) // what is in the two fields, finished or not
  const [turn, setTurn] = useState(0) // typing redraws the calendar at the new days, without taking focus
  useFollow(open, button, panel, { gap: 8 })

  // The server cannot know the reader's language, so the first paint is in English and then corrected.
  const own = useSyncExternalStore(never, () => navigator.language, () => 'en-GB'), lang = locale ?? own
  const months = useSyncExternalStore(watch, () => (matchMedia(phone).matches ? 1 : 2), () => 2)
  const now = today ?? (shown ? readerToday() : '')
  const say = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
  // Servers and browsers put different kinds of space around the dash, which React would treat as a mismatch.
  const span = (r: Range) => say.formatRange(read(r.from), read(r.to)).replace(/\s+/g, ' ')
  const fits = (r: Range) => (!min || r.from >= min) && (!max || r.to <= max)
  const whole = (r: Range) => /^[1-9]\d{3}-/.test(r.from) && /^[1-9]\d{3}-/.test(r.to)
  const count = value ? Math.round((+read(value.to) - +read(value.from)) / 864e5) + 1 : 0

  function shut() { panel.current?.hidePopover(); button.current?.focus() }
  function choose(next: Range | null) { onValueChange(next); shut() }
  function pick(day: string) {
    if (anchor) { const [from, to] = [anchor, day].sort(); choose({ from, to }); return }
    const next = side && value && { ...value, [side]: day }
    if (next && next.from <= next.to) { choose(next); return }
    setAnchor(day); setSide(undefined); setEnds({ from: day, to: '' })
  }
  function type(next: Range) {
    setEnds(next); setAnchor(undefined)
    if (whole(next) && next.from <= next.to && fits(next)) { onValueChange(next); setTurn(turn + 1) }
  }
  const wrong = !whole(ends) ? '' : ends.from > ends.to ? 'The last day is before the first.' : fits(ends) ? '' : `Choose days ${min ? `from ${say.format(read(min))}` : ''}${min && max ? ' ' : ''}${max ? `up to ${say.format(read(max))}` : ''}.`

  const next = anchor ? 'to' : side ?? (value ? undefined : 'from')
  const status = anchor ? 'Now choose the last day' : side && value ? `Choose a new ${side === 'from' ? 'first' : 'last'} day` : count ? `${count} ${count === 1 ? 'day' : 'days'}` : 'Choose the first day'

  const f = { label, hideLabel, hint, error }, { 'aria-describedby': note } = wire(id, f)
  return (
    <>
      <Field {...f} id={id}>
        <button ref={button} id={id} type="button" className="px-range-btn" data-none={value ? undefined : ''} disabled={disabled} aria-haspopup="dialog" aria-expanded={open} aria-describedby={note} aria-labelledby={`${id}b ${id}v`} popoverTarget={`${id}c`}>
          <Icon name="calendar" active={open} /><span id={`${id}v`}>{value ? span(value) : placeholder}</span><Icon name="down" scale={1} />
          <span id={`${id}b`} hidden>{label}</span>
        </button>
      </Field>
      {name && <><input type="hidden" name={`${name}-from`} value={value?.from ?? ''} /><input type="hidden" name={`${name}-to`} value={value?.to ?? ''} /></>}
      <div ref={panel} id={`${id}c`} popover="auto" role="dialog" aria-label={label} className="px-menu px-pop" data-scroll
        onToggle={(e) => {
          const showing = e.newState === 'open'
          setOpen(showing); setAnchor(undefined); setSide(undefined); setTurn(0); setEnds(value ?? { from: '', to: '' })
          if (showing) place(button.current!, panel.current!, { gap: 8 })
        }}>
        <div className="px-pop-in" inert={!open}>{shown && <div className="px-range">
          <div className="px-range-bar">
            {(['from', 'to'] as const).map((k) => (
              <label key={k} data-next={next === k || undefined}><span>{k === 'from' ? 'First day' : 'Last day'}</span>
                <input type="date" className="px-date" value={ends[k]} min={min} max={max} aria-invalid={!!wrong || undefined} aria-describedby={wrong ? `${id}w` : undefined} onFocus={() => { if (!anchor) setSide(k) }} onChange={(e) => type({ ...ends, [k]: e.target.value })} /></label>))}
            <div><span aria-live="polite">{status}</span>{value && !anchor && <button type="button" className="px-menu-btn" onClick={() => choose(null)}>Clear</button>}</div>
          </div>
          {wrong && <p id={`${id}w`} role="alert">{wrong}</p>}
          <Calendar key={turn} focus={turn === 0} from={value?.from ?? ''} to={value?.to ?? ''} {...{ anchor, min, max, now, weekStart, months }} locale={lang} onPick={pick} />
          {shortcuts.length > 0 && <div className="px-range-quick" role="group" aria-label="Shortcuts">{shortcuts.map((s) => {
            const r = s.range(now)
            return <button key={s.label} type="button" aria-pressed={!anchor && r.from === value?.from && r.to === value?.to} disabled={!fits(r)} onClick={() => choose(r)}>{s.label}</button>
          })}</div>}
        </div>}</div>
      </div>
    </>
  )
}
