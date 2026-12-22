'use client'
import { useEffect, useRef, useState, type RefObject } from 'react'

/** Keeps the last content for a moment after closing, so it can leave the screen instead of vanishing. */
export function useHold<T>(open: boolean, value: T): T | null {
  const last = useRef(value)
  const [held, setHeld] = useState(open)
  if (open && !held) setHeld(true)
  useEffect(() => { if (open) last.current = value })
  useEffect(() => {
    if (open) return
    const t = setTimeout(() => setHeld(false), 600) // well after --px-t-out, as a busy browser may start the fade late
    return () => clearTimeout(t)
  }, [open])
  return open ? value : held ? last.current : null
}

/** Moves one marker to whichever child has data-on, and keeps it there when sizes change. */
export function useMarker(box: RefObject<HTMLElement | null>, now: string) {
  useEffect(() => {
    const el = box.current!
    const place = () => {
      const on = el.querySelector<HTMLElement>('[data-on]')
      if (!on) return
      el.style.setProperty('--x', `${on.offsetLeft}px`)
      el.style.setProperty('--w', `${on.offsetWidth}px`)
      el.dataset.marked = ''
    }
    place()
    const watch = new ResizeObserver(place)
    for (const child of el.children) if (!child.classList.contains('px-mark')) watch.observe(child)
    return () => watch.disconnect()
  }, [box, now])
}

/** Counts milliseconds while running, and keeps the last count when it stops. Null until it has begun. */
export function useClock(running: boolean, since?: number) {
  const [ms, setMs] = useState<number | null>(null)
  useEffect(() => {
    if (!running) return
    const from = since ?? Date.now(), tick = () => setMs(Math.max(0, Date.now() - from))
    tick()
    const id = setInterval(tick, 100)
    return () => { tick(); clearInterval(id) }
  }, [running, since])
  return ms
}
/** 0.8s, 12s, 1m 04s */
export const clock = (ms: number) => (ms < 9950 ? `${(ms / 1000).toFixed(1)}s` : ms < 60000 ? `${Math.floor(ms / 1000)}s` : `${Math.floor(ms / 60000)}m ${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}s`)
