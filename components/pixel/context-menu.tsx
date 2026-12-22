'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { menuItems, menuKeys, type MenuItem } from './menu'
import { place } from './place'

export type ContextMenuProps = {
  /** Names the menu. */
  label: string
  items: MenuItem[]
  /** The area it belongs to. */
  children: ReactNode
}

/** More actions where you press: right click, press and hold, or the menu key. */
export function ContextMenu({ label, items, children }: ContextMenuProps) {
  const area = useRef<HTMLDivElement>(null), list = useRef<HTMLDivElement>(null)
  const back = useRef<HTMLElement | null>(null), held = useRef(false), timer = useRef<ReturnType<typeof setTimeout>>(undefined), from = useRef([0, 0])
  const [open, setOpen] = useState(false)
  useEffect(() => () => clearTimeout(timer.current), [])

  function show(x: number, y: number) {
    const el = list.current!
    if (!el.matches(':popover-open')) back.current = document.activeElement as HTMLElement
    el.showPopover(); setOpen(true)
    place({ getBoundingClientRect: () => new DOMRect(x, y, 0, 0) }, el, { gap: 2 })
    el.focus({ preventScroll: true })
  }
  function shut() { list.current?.hidePopover(); setOpen(false); if (back.current?.isConnected) back.current.focus({ preventScroll: true }) }
  // Closed by hand, because the browser would take letting go of the right button for a press outside.
  useEffect(() => {
    if (!open) return
    const away = (e: Event) => { if (!(e.target instanceof Node && list.current?.contains(e.target))) { list.current?.hidePopover(); setOpen(false) } }
    document.addEventListener('pointerdown', away, true); addEventListener('scroll', away, true); addEventListener('resize', away); addEventListener('blur', away)
    return () => { document.removeEventListener('pointerdown', away, true); removeEventListener('scroll', away, true); removeEventListener('resize', away); removeEventListener('blur', away) }
  }, [open])
  const free = () => clearTimeout(timer.current)
  return (
    <>
      <div ref={area} className="px-context" data-open={open || undefined}
        onContextMenu={(e) => { e.preventDefault(); free(); if (held.current) return; const b = (e.target as Element).getBoundingClientRect(), key = !e.clientX && !e.clientY; show(key ? b.left + 8 : e.clientX, key ? b.bottom : e.clientY) }}
        onPointerDown={(e) => { held.current = false; if (e.pointerType === 'mouse') return; const { clientX: x, clientY: y } = e; from.current = [x, y]; free(); timer.current = setTimeout(() => { held.current = true; show(x, y) }, 480) }}
        onPointerMove={(e) => { if (Math.hypot(e.clientX - from.current[0], e.clientY - from.current[1]) > 8) free() }} onPointerUp={free} onPointerCancel={free}
        // Letting go after a long press is not a press.
        onClickCapture={(e) => { if (held.current) { held.current = false; e.preventDefault(); e.stopPropagation() } }}>{children}</div>
      <div ref={list} popover="manual" role="menu" aria-label={label} tabIndex={-1} className="px-menu px-context-list"
        onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); shut() } else menuKeys(e, shut) }} onContextMenu={(e) => e.preventDefault()}>
        <p className="px-menu-title" aria-hidden>{label}</p>
        {menuItems(items, shut)}
      </div>
    </>
  )
}
