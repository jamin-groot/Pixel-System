'use client'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Icon } from './icon'
import { Field, wire, type FieldProps } from './input'
import { useHold } from './motion'
import { place, useFollow } from './place'

export type ColorFieldProps = FieldProps & {
  /** A colour as #4d8dff. */
  value: string
  onValueChange: (value: string) => void
  /** Colours to start from. */
  swatches?: string[]
  name?: string
  disabled?: boolean
}
type Hsv = [h: number, s: number, v: number]
const clamp = (n: number, top = 1) => Math.min(top, Math.max(0, n))
function hex([h, s, v]: Hsv) { const f = (n: number) => { const k = (n + h / 60) % 6; return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255).toString(16).padStart(2, '0') }; return `#${f(5)}${f(3)}${f(1)}` }
function hsv(c: string): Hsv {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255), v = Math.max(r, g, b), d = v - Math.min(r, g, b)
  return [d ? ((v === r ? (g - b) / d : v === g ? 2 + (b - r) / d : 4 + (r - g) / d) * 60 + 360) % 360 : 0, v ? d / v : 0, v]
}
/** Accepts #abc, abc and aabbcc. */
function read(text: string) { const t = text.trim().replace(/^#/, '').toLowerCase(); return /^[0-9a-f]{6}$/.test(t) ? `#${t}` : /^[0-9a-f]{3}$/.test(t) ? `#${[...t].map((x) => x + x).join('')}` : null }
const COLS = 16, ROWS = 9
const colours = ['#3a55e6', '#6cc04a', '#ffd23f', '#f0a51f', '#d8344f', '#ff9ec4', '#8a5cf0', '#17161f']

/** Type a colour, start from a swatch, or pick a square. */
export function ColorField({ label, hideLabel, hint, error, value, onValueChange, swatches = colours, ...rest }: ColorFieldProps) {
  const id = useId(), f = { label, hideLabel, hint, error }
  const button = useRef<HTMLButtonElement>(null), panel = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false), shown = useHold(open, true), [draft, setDraft] = useState<string | null>(null)
  // Grey has no hue of its own, so the last one is remembered.
  const good = read(value) ?? '#000000', [kept, setKept] = useState<Hsv>(() => hsv(good)), now = hex(kept) === good ? kept : hsv(good)
  useFollow(open, button, panel, { align: 'end', gap: 8 })
  function set(next: Hsv) { setKept(next); setDraft(null); onValueChange(hex(next)) }
  function type(text: string) { setDraft(text); const c = read(text); if (c && (text.replace('#', '').length === 6)) onValueChange(c) }
  function settle() { const c = draft !== null && read(draft); if (c) onValueChange(c); setDraft(null) }
  return (
    <>
      <Field {...f} id={id} end={<button ref={button} type="button" className="px-icon-btn px-field-btn" aria-label={`Open the colours for ${label}`} aria-haspopup="dialog" aria-expanded={open} popoverTarget={`${id}c`} disabled={rest.disabled}><Icon name="palette" active={open} /></button>}>
        <span className="px-color-now" aria-hidden style={{ background: good }} />
        <input {...rest} {...wire(id, f)} className="px-color-text" value={draft ?? value} spellCheck={false} autoComplete="off" autoCapitalize="none" maxLength={7} onChange={(e) => type(e.target.value)} onBlur={settle} onKeyDown={(e) => { if (e.key === 'Enter') settle() }} />
      </Field>
      <div ref={panel} id={`${id}c`} popover="auto" role="dialog" aria-label={label} className="px-menu px-pop" data-scroll
        onToggle={(e) => { const o = e.newState === 'open'; setOpen(o); if (o) { place(button.current!, panel.current!, { align: 'end', gap: 8 }); setTimeout(() => panel.current?.querySelector<HTMLElement>('[role=slider]')?.focus({ preventScroll: true })) } }}>
        <div className="px-pop-in" inert={!open}>{shown && <div className="px-color">
          <Plane now={now} onChange={set} />
          <Hue now={now} onChange={set} />
          <div className="px-color-swatches" role="group" aria-label="Swatches">{swatches.map((c) => <button key={c} type="button" aria-label={c} aria-pressed={c.toLowerCase() === good} style={{ background: c }} onClick={() => { const x = read(c); if (x) set(hsv(x)) }}>{c.toLowerCase() === good && <Icon name="check" scale={1} />}</button>)}</div>
        </div>}</div>
      </div>
    </>
  )
}

/** Follows a finger or a mouse from the press until it is let go. */
const drag = (to: (x: number, y: number) => void) => {
  const go = (e: PointerEvent<HTMLElement>) => { const b = e.currentTarget.getBoundingClientRect(); to(clamp((e.clientX - b.left) / b.width), clamp((e.clientY - b.top) / b.height)) }
  return { onPointerDown: (e: PointerEvent<HTMLElement>) => { if (e.button) return; e.currentTarget.setPointerCapture(e.pointerId); go(e) }, onPointerMove: (e: PointerEvent<HTMLElement>) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) go(e) } }
}
const cell = (n: number, of: number) => Math.min(of - 1, Math.floor(n * of)) / (of - 1) // the first and last square are pure

function Plane({ now, onChange }: { now: Hsv; onChange: (next: Hsv) => void }) {
  const ref = useRef<HTMLCanvasElement>(null), [h, s, v] = now
  useEffect(() => { const c = ref.current!.getContext('2d')!; for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) { c.fillStyle = hex([h, x / (COLS - 1), 1 - y / (ROWS - 1)]); c.fillRect(x, y, 1, 1) } }, [h])
  function onKeyDown(e: KeyboardEvent) {
    const [x, y] = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key] ?? [0, 0]; if (!x && !y) return
    e.preventDefault(); onChange([h, clamp(s + x / (COLS - 1)), clamp(v + y / (ROWS - 1))])
  }
  return (
    <div className="px-color-plane" role="slider" tabIndex={0} aria-label="Strength and brightness" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s * 100)} aria-valuetext={`Strength ${Math.round(s * 100)}%, brightness ${Math.round(v * 100)}%`}
      onKeyDown={onKeyDown} {...drag((x, y) => onChange([h, cell(x, COLS), 1 - cell(y, ROWS)]))}>
      <canvas ref={ref} width={COLS} height={ROWS} aria-hidden /><i style={{ width: `${100 / COLS}%`, height: `${100 / ROWS}%`, left: `${Math.round(s * (COLS - 1)) / COLS * 100}%`, top: `${Math.round((1 - v) * (ROWS - 1)) / ROWS * 100}%` }} />
    </div>
  )
}
function Hue({ now, onChange }: { now: Hsv; onChange: (next: Hsv) => void }) {
  const ref = useRef<HTMLCanvasElement>(null), [h, s, v] = now, n = 24
  useEffect(() => { const c = ref.current!.getContext('2d')!; for (let x = 0; x < n; x++) { c.fillStyle = hex([x * 360 / n, .85, 1]); c.fillRect(x, 0, 1, 1) } }, [])
  // A grey or a black would not show the new hue, so give it some strength.
  const to = (x: number) => onChange([x * 360 / n, s || .8, v || .8]), at = Math.round(h * n / 360) % n
  return (
    <div className="px-color-hue" role="slider" tabIndex={0} aria-label="Hue" aria-valuemin={0} aria-valuemax={359} aria-valuenow={Math.round(h)} aria-valuetext={`${Math.round(h)} degrees`}
      onKeyDown={(e) => { const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (by) { e.preventDefault(); to((at + by + n) % n) } }} {...drag((x) => to(Math.min(n - 1, Math.floor(x * n))))}>
      <canvas ref={ref} width={n} height={1} aria-hidden /><i style={{ width: `${100 / n}%`, left: `${at / n * 100}%` }} />
    </div>
  )
}
