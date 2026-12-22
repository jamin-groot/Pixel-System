'use client'
import { useId, useRef } from 'react'
import { useMarker } from './motion'

export type SegmentedProps<V extends string> = { label: string; options: { value: V; label: string }[]; value: V; onValueChange: (value: V) => void }

export function Segmented<V extends string>({ label, options, value, onValueChange }: SegmentedProps<V>) {
  const name = useId()
  const box = useRef<HTMLDivElement>(null)
  useMarker(box, value)
  return (
    <div ref={box} className="px-seg" role="radiogroup" aria-label={label}>
      {options.map((o) => <label key={o.value} data-on={o.value === value || undefined}><input type="radio" name={name} checked={o.value === value} onChange={() => onValueChange(o.value)} /><span>{o.label}</span></label>)}
      <i className="px-mark px-mark-seg" aria-hidden />
    </div>
  )
}
