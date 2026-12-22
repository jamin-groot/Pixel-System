'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useHold } from './motion'
import { place, useFollow } from './place'

export type HoverCardProps = {
  /** What the card is about: one link or button. */
  children: ReactNode
  /** What the card shows. It may hold links. */
  card: ReactNode
  align?: 'start' | 'center' | 'end'
}
const gap = 8

/** A closer look at a link, without leaving the page. */
export function HoverCard({ children, card, align = 'start' }: HoverCardProps) {
  const by = useRef<HTMLSpanElement>(null), panel = useRef<HTMLSpanElement>(null), wait = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [open, setOpen] = useState(false), shown = useHold(open, card)
  useFollow(open, by, panel, { align, gap })
  function set(next: boolean, after = 0) { clearTimeout(wait.current); wait.current = setTimeout(() => setOpen(next), after) }
  useEffect(() => () => clearTimeout(wait.current), [])
  useEffect(() => {
    if (!open) return
    const el = panel.current!
    el.showPopover(); place(by.current!, el, { align, gap })
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (el.contains(document.activeElement)) by.current?.querySelector<HTMLElement>('a, button')?.focus(); setOpen(false) } }
    document.addEventListener('keydown', key, true)
    return () => { document.removeEventListener('keydown', key, true); if (el.isConnected) el.hidePopover() }
  }, [open, align])
  return (
    <span className="px-hover" onPointerEnter={(e) => e.pointerType === 'mouse' && set(true, 350)} onPointerLeave={(e) => e.pointerType === 'mouse' && set(false, 220)}
      onFocus={(e) => e.target.matches(':focus-visible') && set(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) set(false) }}>
      <span ref={by}>{children}</span>
      <span ref={panel} popover="manual" className="px-tip px-hover-card" inert={!open}>{shown}</span>
    </span>
  )
}
