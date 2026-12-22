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
    const t = setTimeout(() => setHeld(false), 220) // a little longer than --px-t-out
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
