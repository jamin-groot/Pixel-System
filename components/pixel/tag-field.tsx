'use client'
import { useId, useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react'
import { Icon } from './icon'
import { Field, wire, type FieldProps } from './input'

export type TagFieldProps = FieldProps & {
  value: string[]
  onValueChange: (value: string[]) => void
  placeholder?: string
  /** No more than this many. */
  max?: number
  /** Changes a tag before it goes in. Return an empty string to refuse it. */
  clean?: (text: string) => string
  /** Sends one hidden field for each tag. */
  name?: string
  disabled?: boolean
}

/** Several short words in one field. Enter or a comma adds one, Backspace twice takes the last one away. */
export function TagField({ label, hideLabel, hint, error, value, onValueChange, placeholder, max = Infinity, clean = (t) => t, name, disabled }: TagFieldProps) {
  const id = useId(), f = { label, hideLabel, hint, error }, field = useRef<HTMLInputElement>(null)
  const [text, setText] = useState(''), [armed, setArmed] = useState(false), [twice, setTwice] = useState({ tag: '', n: 0 }), [said, setSaid] = useState('')
  function add(raw: string) {
    const next = [...value]
    let again = ''
    for (const part of raw.split(/[,\n\t]/)) {
      const tag = clean(part.trim()), old = next.find((t) => t.toLowerCase() === tag.toLowerCase())
      if (old) again = old
      else if (tag && next.length < max) next.push(tag)
    }
    if (again) { setTwice({ tag: again, n: twice.n + 1 }); setSaid(`${again} is already there`) }
    if (next.length > value.length) { onValueChange(next); setSaid(`Added ${next.slice(value.length).join(', ')}`) }
    setText('')
  }
  function drop(tag: string) { onValueChange(value.filter((t) => t !== tag)); setSaid(`Removed ${tag}`); setArmed(false); field.current?.focus() }
  function onKeyDown(e: KeyboardEvent) {
    if (e.nativeEvent.isComposing) return
    if ((e.key === 'Enter' || e.key === ',') && text.trim()) { e.preventDefault(); add(text) }
    else if (e.key === ',') e.preventDefault()
    else if (e.key === 'Backspace' && !text && value.length) { const last = value[value.length - 1]; if (armed) drop(last); else { setArmed(true); setSaid(`Press again to remove ${last}`) } }
    else if (e.key !== 'Shift') setArmed(false)
  }
  function onPaste(e: ClipboardEvent) { const t = e.clipboardData.getData('text'); if (/[,\n\t]/.test(t)) { e.preventDefault(); add(text + t) } }
  return (
    <Field {...f} id={id}>
      <div className="px-tags" onPointerDown={(e) => { if (e.target === e.currentTarget) { e.preventDefault(); field.current?.focus() } }}>
        {value.map((t, i) => (
          <span key={t + (twice.tag === t ? twice.n : '')} className="px-tag" data-armed={(armed && i === value.length - 1) || undefined} data-twice={twice.tag === t || undefined}>
            <span>{t}</span><button type="button" aria-label={`Remove ${t}`} disabled={disabled} onClick={() => drop(t)}><Icon name="close" scale={1} /></button>
            {name && <input type="hidden" name={name} value={t} />}
          </span>
        ))}
        <input ref={field} {...wire(id, f)} value={text} disabled={disabled} placeholder={value.length ? undefined : placeholder} readOnly={value.length >= max} enterKeyHint="done" autoComplete="off"
          onChange={(e) => { setText(e.target.value); setArmed(false) }} onKeyDown={onKeyDown} onPaste={onPaste} onBlur={() => { setArmed(false); if (text.trim()) add(text) }} />
      </div>
      <span role="status" className="px-hidden">{said}</span>
    </Field>
  )
}
