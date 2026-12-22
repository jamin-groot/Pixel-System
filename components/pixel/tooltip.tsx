'use client'
import { cloneElement, useEffect, useId, useRef, useState, type ReactElement } from 'react'
import { place, useFollow } from './place'

export type TooltipProps = {
  /** A few words. Never something people cannot do without: touch screens do not show it. */
  text: string
  /** One button, link or field. */
  children: ReactElement<{ 'aria-describedby'?: string; 'aria-label'?: string }>
}

/** Appears when a mouse rests on something, or the keyboard reaches it. */
export function Tooltip({ text, children }: TooltipProps) {
  const id = useId()
  const by = useRef<HTMLSpanElement>(null)
  const tip = useRef<HTMLSpanElement>(null)
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [open, setOpen] = useState(false)
  const options = { align: 'center', above: true, gap: 8 } as const
  useFollow(open, by, tip, options)

  function set(next: boolean, after = 0) { clearTimeout(wait.current); if (after) wait.current = setTimeout(() => setOpen(next), after); else setOpen(next) }
  useEffect(() => () => clearTimeout(wait.current), [])
  useEffect(() => {
    if (!open) return
    const el = tip.current!
    el.showPopover()
    place(by.current!, el, { align: 'center', above: true, gap: 8 })
    // Escape puts the tip away, and only the tip: a dialog underneath stays open.
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false) } }
    document.addEventListener('keydown', key, true)
    return () => { document.removeEventListener('keydown', key, true); if (el.isConnected) el.hidePopover() }
  }, [open])

  return (
    <span ref={by} className="px-tip-by"
      onPointerEnter={(e) => e.pointerType === 'mouse' && set(true, 400)} onPointerLeave={() => set(false, 120)} onPointerDown={() => set(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && set(true)} onBlur={() => set(false)}>
      {cloneElement(children, { 'aria-describedby': children.props['aria-label'] === text ? undefined : id })}
      <span ref={tip} id={id} popover="manual" role="tooltip" className="px-tip">{text}</span>
    </span>
  )
}
