'use client'
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { useHold } from './motion'
import { Sprite } from './sprite'
import type { SpriteName } from './sprites'

export type ToastProps = {
  open: boolean
  onClose: () => void
  sprite?: SpriteName
  children: ReactNode
  /** Milliseconds before it leaves. 0 keeps it open. Hover and focus pause it. */
  duration?: number
}

export function Toast({ open, onClose, sprite = 'mail', children, duration = 6000 }: ToastProps) {
  const [held, setHeld] = useState(false)
  const shown = useHold(open, { sprite, children })
  const from = useRef<number | null>(null)
  const close = useRef(onClose)
  useEffect(() => { close.current = onClose })
  useEffect(() => { if (!open) setHeld(false) }, [open])
  useEffect(() => {
    if (!open || held || !duration) return
    const t = setTimeout(() => close.current(), duration)
    return () => clearTimeout(t)
  }, [open, held, duration])

  // On touch screens a sideways swipe throws it away. It follows the finger, and eases back if let go early.
  const swipe = {
    onPointerDown: (e: PointerEvent) => { if (e.pointerType === 'touch') from.current = e.clientX },
    onPointerMove: (e: PointerEvent<HTMLElement>) => { if (from.current !== null) Object.assign(e.currentTarget.style, { transition: 'none', transform: `translateX(${Math.round(e.clientX - from.current)}px)` }) },
    onPointerUp: (e: PointerEvent<HTMLElement>) => { if (from.current !== null && Math.abs(e.clientX - from.current) > 80) onClose(); else if (from.current !== null) Object.assign(e.currentTarget.style, { transition: '', transform: '' }); from.current = null },
    onPointerCancel: (e: PointerEvent<HTMLElement>) => { Object.assign(e.currentTarget.style, { transition: '', transform: '' }); from.current = null },
  }

  // The status region is always on the page, so screen readers notice what lands in it.
  return (
    <div className="px-toast-region" role="status">
      {shown && (
        <div className="px-toast" data-leaving={!open || undefined} {...swipe} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
          <Sprite name={shown.sprite} scale={3} />
          <span>{shown.children}</span>
          <button type="button" aria-label="Dismiss" onClick={onClose}>
            <svg viewBox="0 0 7 7" width="14" height="14" shapeRendering="crispEdges" aria-hidden><path d="M0 0h2v1h1v1h1V1h1V0h2v2H6v1H5v1h1v1h1v2H5V6H4V5H3v1H2v1H0V5h1V4h1V3H1V2H0z" /></svg>
          </button>
        </div>
      )}
    </div>
  )
}
