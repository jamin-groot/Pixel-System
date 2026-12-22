'use client'
import { useEffect, useId, useRef, useState, type KeyboardEvent, type SelectHTMLAttributes } from 'react'
import { Icon } from './icon'
import { Field, type FieldProps } from './input'
import { useHold } from './motion'
import { place, useFollow } from './place'

export type SelectProps = FieldProps & Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children' | 'multiple' | 'size'> & { options: { value: string; label: string }[] }

/** One choice from a list. A real select sits underneath, so forms, resets and onChange work as usual. */
export function Select({ label, hideLabel, hint, error, id, options, className = '', value, defaultValue, onChange, onInvalid, autoFocus, ...rest }: SelectProps) {
  const auto = useId(), use = id ?? auto
  const real = useRef<HTMLSelectElement>(null), button = useRef<HTMLButtonElement>(null), list = useRef<HTMLDivElement>(null)
  const by = useRef<Element>(null)
  const typed = useRef({ text: '', at: 0 })
  const [own, setOwn] = useState(String(defaultValue ?? options[0]?.value ?? ''))
  const [open, setOpen] = useState(false)
  const [at, setAt] = useState(0)
  const [missing, setMissing] = useState('') // the browser's words when a form needs a choice
  const shown = useHold(open, true) // stays drawn while the list leaves
  const current = String(value ?? own), chosen = Math.max(0, options.findIndex((o) => o.value === current))
  const last = options.length - 1, now = Math.min(at, last)
  const wrong = error || missing, note = wrong || hint ? `${use}n` : undefined
  useFollow(open, by, list, {})

  useEffect(() => {
    const el = list.current!
    if (!open) return
    const box = by.current = button.current!.parentElement!
    el.style.minWidth = `${box.offsetWidth}px`
    el.showPopover()
    place(box, el)
    return () => { if (el.isConnected) el.hidePopover() }
  }, [open])
  useEffect(() => { if (open) list.current!.querySelector('[data-at]')?.scrollIntoView({ block: 'nearest' }) }, [open, now])
  useEffect(() => {
    const form = real.current!.form
    const reset = () => setTimeout(() => { if (real.current) setOwn(real.current.value); setMissing('') })
    form?.addEventListener('reset', reset)
    return () => form?.removeEventListener('reset', reset)
  }, [])

  function show(i = chosen) { if (rest.disabled || last < 0) return; setAt(i); setOpen(true) }
  function pick(i: number) {
    setOpen(false)
    const el = real.current!
    if (!options[i] || i === chosen) return
    el.value = options[i].value
    el.dispatchEvent(new Event('change', { bubbles: true }))
  }
  /** Typing jumps to a choice. The same letter again goes to the next one that starts with it. */
  function find(key: string) {
    const t = typed.current, time = Date.now()
    t.text = (time - t.at > 700 ? '' : t.text) + key.toLowerCase(); t.at = time
    const same = [...t.text].every((c) => c === t.text[0]), word = same ? t.text[0] : t.text
    const from = (open ? now : chosen) + (same ? 1 : 0)
    for (let n = 0; n <= last; n++) { const i = (from + n) % (last + 1); if (options[i].label.toLowerCase().startsWith(word)) return show(i) }
    if (!open) show()
  }
  function onKeyDown(e: KeyboardEvent) {
    if (e.ctrlKey || e.metaKey) return
    const spelling = e.key === ' ' && typed.current.text && Date.now() - typed.current.at < 700
    if (e.key.length === 1 && !e.altKey && (e.key !== ' ' || spelling)) { e.preventDefault(); return find(e.key) }
    if (!open) {
      const to = { ArrowDown: chosen, ArrowUp: chosen, Enter: chosen, ' ': chosen, Home: 0, End: last }[e.key]
      if (to !== undefined) { e.preventDefault(); show(to) }
      return
    }
    if (e.key === 'Tab') return pick(now)
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return setOpen(false) }
    if (e.key === 'Enter' || e.key === ' ' || (e.altKey && e.key === 'ArrowUp')) { e.preventDefault(); return pick(now) }
    const to = { ArrowDown: now + 1, ArrowUp: now - 1, Home: 0, End: last, PageDown: now + 8, PageUp: now - 8 }[e.key]
    if (to !== undefined) { e.preventDefault(); setAt(Math.max(0, Math.min(last, to))) }
  }

  return (
    <>
      <Field {...{ label, hideLabel, hint }} error={wrong} id={use} end={<Icon name="down" scale={1} className="px-field-end" />}>
        <select ref={real} {...rest} id={use} value={current} tabIndex={-1} aria-hidden onFocus={() => button.current!.focus()}
          onChange={(e) => { setOwn(e.target.value); setMissing(''); onChange?.(e) }}
          onInvalid={(e) => {
            onInvalid?.(e)
            if (e.defaultPrevented) return
            e.preventDefault() // the field says it, in place of the browser's bubble
            setMissing(e.currentTarget.validationMessage)
            const first = [...(e.currentTarget.form?.elements ?? [])].find((el) => 'validity' in el && !(el.validity as ValidityState).valid)
            if (!first || first === e.currentTarget) button.current!.focus()
          }}>
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <button ref={button} type="button" role="combobox" className={`px-pick ${className}`} disabled={rest.disabled} autoFocus={autoFocus}
          aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={`${use}l`} aria-activedescendant={open ? `${use}o${now}` : undefined}
          aria-required={rest.required || undefined} aria-invalid={wrong ? true : undefined} aria-describedby={note}
          onClick={(e) => { e.currentTarget.focus(); if (open) setOpen(false); else show() }} onKeyDown={onKeyDown} onKeyUp={(e) => { if (e.key === ' ') e.preventDefault() }} onBlur={() => setOpen(false)}>
          <span>{options[chosen]?.label}</span>
        </button>
      </Field>
      {/* Presses here must not take focus from the field, or it would close first. */}
      <div ref={list} popover="manual" className="px-list px-pick-list" data-scroll inert={!open} onPointerDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()}>
        <div className="px-list-in" tabIndex={-1}>
          <div id={`${use}l`} role="listbox" aria-label={label}>
            {shown && options.map((o, i) => (
              <div key={o.value} id={`${use}o${i}`} role="option" aria-selected={i === chosen} data-at={i === now || undefined} onPointerMove={() => i !== now && setAt(i)} onClick={() => pick(i)}>
                <span>{o.label}</span>{i === chosen && <Icon name="check" scale={1} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
