'use client'
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Icon } from './icon'

// Days are counted in UTC, so a clock change never skips or repeats one.
const DAY = 864e5
export const read = (iso: string) => new Date(`${iso}T00:00Z`)
const write = (d: Date) => d.toISOString().slice(0, 10)
export const add = (iso: string, days: number) => write(new Date(+read(iso) + days * DAY))
export function addMonths(iso: string, n: number) {
  const d = read(iso), day = d.getUTCDate()
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n)
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()
  d.setUTCDate(Math.min(day, last))
  return write(d)
}
/** Today where the reader is. */
export function today() { const d = new Date(); return write(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))) }
function firstDay(locale: string) {
  try { const l = new Intl.Locale(locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } }; return (l.getWeekInfo?.() ?? l.weekInfo)?.firstDay ?? 1 } catch { return 1 }
}

export type CalendarProps = {
  /** First and last day marked. The same day twice marks one. */
  from: string
  to: string
  /** A range has been started here and waits for its other end, so the days between are previewed. */
  anchor?: string
  min?: string
  max?: string
  now?: string
  locale?: string
  weekStart?: number
  /** Start with the marked day focused. */
  focus?: boolean
  /** Months side by side, showing only their own days. Leave out for one month with the days around it. */
  months?: number
  onPick: (iso: string) => void
  footer?: ReactNode
}

/** The month grid inside DateField and DateRange. */
export function Calendar({ from, to, anchor, min, max, now = today(), locale = navigator.language, weekStart, focus = true, months, onPick, footer }: CalendarProps) {
  const clamp = (iso: string) => (min && iso < min ? min : max && iso > max ? max : iso)
  const [at, setAt] = useState(() => clamp(to || now))
  const count = months ?? 1, month = (iso: string) => `${iso.slice(0, 7)}-01`
  const [view, setView] = useState(() => addMonths(month(at), 1 - count)) // the first month shown; the marked day starts in the last
  const [over, setOver] = useState<string | null>(null)
  const grid = useRef<HTMLDivElement>(null)
  const follow = useRef(focus) // move focus with the day, but not when a month button was pressed
  useEffect(() => { if (follow.current) grid.current!.querySelector<HTMLElement>('[tabindex="0"]')?.focus() }, [at])

  const say = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { ...o, timeZone: 'UTC' })
  const name = say({ month: 'long', year: 'numeric' }), long = say({ dateStyle: 'full' }), num = say({ day: 'numeric' }), wide = say({ weekday: 'long' }), short = say({ weekday: 'short' })
  const start = weekStart ?? firstDay(locale)
  const shown = Array.from({ length: count }, (_, i) => addMonths(view, i))
  const weeksOf = (first: string) => { const corner = add(first, -((read(first).getUTCDay() - (start % 7) + 7) % 7)); return Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => add(corner, w * 7 + d))) }
  const off = (iso: string) => iso !== clamp(iso)
  function go(iso: string) {
    const day = clamp(iso), m = month(day)
    follow.current = true; setAt(day); setOver(day)
    if (m < view) setView(m); else if (m > shown[count - 1]) setView(addMonths(m, 1 - count))
  }
  function turn(n: number) {
    const to = addMonths(view, n), end = addMonths(to, count - 1), m = month(at)
    setView(to)
    if (m < to || m > end) { follow.current = false; setAt(clamp(addMonths(at, n))) } // keep the day Tab reaches in sight
  }
  const [a, z] = anchor ? [anchor, over ?? anchor].sort() : [from, to]

  function onKeyDown(e: KeyboardEvent) {
    if (!(e.target as Element).closest('td')) return
    const place = (read(at).getUTCDay() - (start % 7) + 7) % 7, rtl = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1
    const to = { ArrowLeft: () => add(at, -rtl), ArrowRight: () => add(at, rtl), ArrowUp: () => add(at, -7), ArrowDown: () => add(at, 7), Home: () => add(at, -place), End: () => add(at, 6 - place),
      PageUp: () => addMonths(at, e.shiftKey ? -12 : -1), PageDown: () => addMonths(at, e.shiftKey ? 12 : 1) }[e.key]
    if (to) { e.preventDefault(); go(to()) }
  }
  const back = !!min && add(view, -1) < min, next = !!max && addMonths(view, count) > max
  return (
    <div className="px-cal">
      <div ref={grid} className="px-cal-months" onKeyDown={onKeyDown}>{shown.map((first, i) => (
        <section key={i}>
          <header><b aria-live="polite">{name.format(read(first))}</b>{i === count - 1 && <span>
            <button type="button" className="px-icon-btn" aria-label="Previous month" disabled={back} onClick={() => turn(-1)}><Icon name="left" /></button>
            <button type="button" className="px-icon-btn" aria-label="Next month" disabled={next} onClick={() => turn(1)}><Icon name="right" /></button></span>}</header>
          <table role="grid" aria-label={name.format(read(first))}>
            <thead><tr>{weeksOf(first)[0].map((d) => <th key={d} scope="col" abbr={wide.format(read(d))}>{short.format(read(d)).slice(0, 3)}</th>)}</tr></thead>
            <tbody>{weeksOf(first).map((week) => <tr key={week[0]}>{week.map((d) => {
              const other = month(d) !== first
              if (other && months) return <td key={d} />
              const end = !!d && (d === a || d === z), within = !!a && d > a && d < z
              return (
                <td key={d} role="gridcell" aria-selected={end || within} data-in={a !== z && (end || within) ? (d === a ? 'first' : d === z ? 'last' : 'mid') : undefined}>
                  <button type="button" className="px-day" tabIndex={d === at ? 0 : -1} data-other={other || undefined} aria-current={d === now ? 'date' : undefined} aria-pressed={end} disabled={off(d)}
                    aria-label={`${long.format(read(d))}${a !== z && d === a ? ', first day' : a !== z && d === z ? ', last day' : ''}`}
                    onPointerEnter={() => anchor && setOver(d)} onClick={() => { go(d); onPick(d) }}>{num.format(read(d))}</button>
                </td>)
            })}</tr>)}</tbody>
          </table>
        </section>))}</div>
      {footer && <footer>{footer}</footer>}
    </div>
  )
}
