'use client'
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { Icon } from './icon'
import { Field, wire, type FieldProps } from './input'
import { place, useFollow } from './place'

export type ComboboxProps = FieldProps & {
  options: { value: string; label: string; note?: string }[]
  /** The chosen value, or an empty string for none. */
  value: string
  onValueChange: (value: string) => void
  placeholder?: string
  /** Shown when nothing matches. */
  empty?: string
  /** For sending with a form. */
  name?: string
  disabled?: boolean
}

const MOST = 100 // more rows than anyone reads: typing narrows them down
const plain = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

/** A Select you can type in, for long lists. */
export function Combobox({ label, hideLabel, hint, error, options, value, onValueChange, placeholder, empty = 'No match. Try fewer letters.', name, disabled }: ComboboxProps) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [typed, setTyped] = useState<string | null>(null) // null until someone types
  const [open, setOpen] = useState(false)
  const [at, setAt] = useState(0)
  const chosen = options.find((o) => o.value === value)
  const find = plain(typed ?? '').trim()
  const hits = find ? options.filter((o) => plain(`${o.label} ${o.note ?? ''}`).includes(find)).sort((a, b) => +plain(b.label).startsWith(find) - +plain(a.label).startsWith(find)) : options
  const rows = hits.slice(0, MOST), now = Math.min(at, rows.length - 1)
  const box = () => input.current!.parentElement!
  const by = useRef<Element>(null)
  useFollow(open, by, list, {})

  useEffect(() => {
    const el = list.current!
    if (!open) return
    by.current = box()
    el.style.width = `${box().offsetWidth}px`
    el.showPopover()
    place(box(), el)
    return () => { if (el.isConnected) el.hidePopover() }
  }, [open])
  useEffect(() => { if (open) list.current!.querySelector('[data-at]')?.scrollIntoView({ block: 'nearest' }) }, [open, now, find])

  function show() { if (open || disabled) return; input.current!.select(); setAt(Math.max(0, options.slice(0, MOST).findIndex((o) => o.value === value))); setOpen(true) }
  function shut() { setOpen(false); setTyped(null) }
  function pick(next: string) { if (next !== value) onValueChange(next); shut() }
  function onKeyDown(e: KeyboardEvent) {
    if (e.nativeEvent.isComposing) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) return show()
      if (rows.length) setAt((now + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length)
    }
    if (!open) return
    if (e.key === 'Enter') { e.preventDefault(); if (rows[now]) pick(rows[now].value) }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut() }
  }

  const f = { label, hideLabel, hint, error }
  return (
    <>
      <Field {...f} id={id} end={<Icon name="down" scale={1} className="px-field-end" />}>
        <input ref={input} {...wire(id, f)} className="px-combo" type="text" role="combobox" autoComplete="off" autoCorrect="off" spellCheck={false} placeholder={placeholder} disabled={disabled}
          aria-autocomplete="list" aria-expanded={open} aria-controls={`${id}l`} aria-activedescendant={open && rows.length ? `${id}o${now}` : undefined}
          value={typed ?? chosen?.label ?? ''} onClick={show} onKeyDown={onKeyDown} onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => { setTyped(e.target.value); setAt(0); setOpen(true) }}
          onBlur={() => { if (typed === '' && value) onValueChange(''); shut() }} />
      </Field>
      {name && <input type="hidden" name={name} value={value} />}
      {/* Presses here must not take focus from the field, or it would close first. */}
      <div ref={list} popover="manual" className="px-list" data-scroll onPointerDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()}>
        {/* A scrolling box is a Tab stop of its own in Firefox. The arrow keys already move through the list. */}
        <div className="px-list-in" tabIndex={-1}>
          <div id={`${id}l`} role="listbox" aria-label={label}>
            {open && rows.map((o, i) => (
              <div key={o.value} id={`${id}o${i}`} role="option" aria-selected={o.value === value} data-at={i === now || undefined} onPointerMove={() => i !== now && setAt(i)} onClick={() => pick(o.value)}>
                <span>{o.label}</span>{o.note && <small>{o.note}</small>}{o.value === value && <Icon name="check" scale={1} />}
              </div>
            ))}
          </div>
          {open && !rows.length && <p>{empty}</p>}
          {open && hits.length > MOST && <p>{hits.length - MOST} more. Keep typing to narrow them down.</p>}
        </div>
      </div>
      <span className="px-hidden" role="status">{open && find ? (hits.length ? `${hits.length} ${hits.length === 1 ? 'match' : 'matches'}` : empty) : ''}</span>
    </>
  )
}
