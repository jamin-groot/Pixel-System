'use client'
import { useId } from 'react'

export type SegmentedProps<V extends string> = { label: string; options: { value: V; label: string }[]; value: V; onValueChange: (value: V) => void }

export function Segmented<V extends string>({ label, options, value, onValueChange }: SegmentedProps<V>) {
  const name = useId()
  return (
    <div className="px-seg" role="radiogroup" aria-label={label}>
      {options.map((o) => <label key={o.value}><input type="radio" name={name} checked={o.value === value} onChange={() => onValueChange(o.value)} /><span>{o.label}</span></label>)}
    </div>
  )
}
