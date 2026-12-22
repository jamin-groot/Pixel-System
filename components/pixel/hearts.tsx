'use client'
import { useId, useState } from 'react'
import { Sprite } from './sprite'

export type HeartsProps = { label: string; max?: number; value?: number; defaultValue?: number; onValueChange?: (value: number) => void; name?: string }

export function Hearts({ label, max = 5, value, defaultValue = 0, onValueChange, name }: HeartsProps) {
  const auto = useId()
  const [inner, setInner] = useState(defaultValue)
  const now = value ?? inner
  return (
    <fieldset className="px-hearts">
      <legend>{label}</legend>
      <div>
        {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
          <label key={n} data-full={n <= now || undefined}>
            <input type="radio" name={name ?? auto} value={n} checked={n === now} onChange={() => { setInner(n); onValueChange?.(n) }} aria-label={`${n} of ${max}`} />
            <Sprite name={n <= now ? 'heart' : 'heartEmpty'} scale={4} />
          </label>
        ))}
      </div>
    </fieldset>
  )
}
