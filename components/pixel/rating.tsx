'use client'
import { useId, useState } from 'react'
import { Icon } from './icon'

export type RatingProps = {
  label: string
  value?: number
  defaultValue?: number
  /** Leave it out to only show a score. Halves are drawn then. */
  onValueChange?: (value: number) => void
  max?: number
  /** One word for each star, shown beside them. */
  words?: string[]
  /** Something after a shown score, such as the number of votes. */
  note?: string
  name?: string
}

/** Stars to give, or a score to show. */
export function Rating({ label, value, defaultValue = 0, onValueChange, max = 5, words, note, name }: RatingProps) {
  const auto = useId(), [inner, setInner] = useState(defaultValue), [over, setOver] = useState(0)
  const now = value ?? inner, all = Array.from({ length: max }, (_, i) => i + 1)
  if (!onValueChange) {
    const half = Math.round(now * 2) / 2
    return (
      <span className="px-rate-show"><span role="img" aria-label={`${label}: ${now} out of ${max}`}>
        {all.map((n) => <span key={n} aria-hidden><Icon name="star" move={false} /><span data-part={half >= n ? 'full' : half > n - 1 ? 'half' : 'none'}><Icon name="star" active move={false} /></span></span>)}
      </span><b aria-hidden>{now}</b>{note && <small>{note}</small>}</span>
    )
  }
  const set = (n: number) => { setInner(n); onValueChange(n) }
  const lit = over || now
  return (
    <fieldset className="px-rate" onPointerLeave={() => setOver(0)}>
      <legend>{label}</legend>
      <div>
        {all.map((n) => (
          <label key={n} data-full={n <= lit || undefined} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOver(n) }}>
            {/* Pressing the chosen star again takes the score back. */}
            <input type="radio" name={name ?? auto} value={n} checked={n === now} aria-label={words?.[n - 1] ? `${n} of ${max}, ${words[n - 1]}` : `${n} of ${max}`} onChange={() => set(n)} onClick={(e) => { if (n === now && e.detail) { set(0); setOver(0) } }} />
            <span key={String(n <= now)} style={{ animationDelay: `${(n - 1) * 40}ms` }}><Icon name="star" active={n <= lit} scale={3} move={false} /></span>
          </label>
        ))}
        {words && <span className="px-rate-word" aria-hidden key={lit}>{words[lit - 1]}</span>}
      </div>
    </fieldset>
  )
}
