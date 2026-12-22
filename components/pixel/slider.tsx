'use client'
import { useId, useRef, useState, type CSSProperties } from 'react'
import { Sprite } from './sprite'

export type SliderProps = {
  label: string
  min?: number
  max?: number
  step?: number
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** Turns the number into words, on screen and for screen readers. */
  format?: (value: number) => string
  disabled?: boolean
}

export function Slider({ label, min = 0, max = 100, step = 1, value, defaultValue = min, onValueChange, format = String, disabled }: SliderProps) {
  const id = useId()
  const [inner, setInner] = useState(defaultValue)
  const [walking, setWalking] = useState(false)
  const [left, setLeft] = useState(false)
  const rest = useRef<ReturnType<typeof setTimeout>>(undefined)
  const now = value ?? inner

  function move(next: number) {
    setLeft(next < now)
    setInner(next)
    setWalking(true)
    clearTimeout(rest.current)
    rest.current = setTimeout(() => setWalking(false), 220)
    onValueChange?.(next)
  }

  return (
    <div className="px-slider" style={{ '--at': (now - min) / (max - min) } as CSSProperties}>
      <div className="px-slider-top"><label htmlFor={id}>{label}</label><output htmlFor={id}>{format(now)}</output></div>
      <div className="px-slider-body">
        <span className="px-slider-track" aria-hidden />
        <input id={id} type="range" min={min} max={max} step={step} value={now} disabled={disabled} aria-valuetext={format(now)} onChange={(e) => move(e.target.valueAsNumber)} />
        <span className="px-slider-duck" data-left={left || undefined} aria-hidden><Sprite name="duck" scale={3} playing={walking} /></span>
      </div>
    </div>
  )
}
