'use client'
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Icon, type IconName } from './icon'

export type MenuProps = {
  /** Names the menu, and the button when it only shows an icon. */
  label: string
  /** What the button shows. Three dots if left out. */
  children?: ReactNode
  items: { label: string; icon?: IconName; onSelect: () => void; danger?: boolean; disabled?: boolean }[]
}

export function Menu({ label, children, items }: MenuProps) {
  const id = useId()
  const button = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const choices = () => [...list.current!.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')]

  // The browser's popover puts the list above everything and closes it on an outside press.
  function place() {
    const b = button.current!.getBoundingClientRect(), l = list.current!
    l.style.left = `${Math.max(8, Math.min(b.right - l.offsetWidth, innerWidth - l.offsetWidth - 8))}px`
    l.style.top = `${b.bottom + 4 + l.offsetHeight > innerHeight ? Math.max(8, b.top - 4 - l.offsetHeight) : b.bottom + 4}px`
    choices()[0]?.focus()
  }
  function shut(focus = true) { list.current?.hidePopover(); if (focus) button.current?.focus() }
  function onKeyDown(e: KeyboardEvent) {
    const all = choices(), i = all.indexOf(document.activeElement as HTMLButtonElement)
    const to = { ArrowDown: (i + 1) % all.length, ArrowUp: (i - 1 + all.length) % all.length, Home: 0, End: all.length - 1 }[e.key]
    if (to !== undefined) { e.preventDefault(); all[to].focus() }
    if (e.key === 'Tab') shut()
  }

  return (
    <>
      <button ref={button} type="button" className={children ? 'px-menu-btn' : 'px-icon-btn'} aria-label={children ? undefined : label} aria-haspopup="menu" aria-expanded={open} popoverTarget={id}>{children ?? <Icon name="more" />}{children && <Icon name="down" scale={1} />}</button>
      <div ref={list} id={id} popover="auto" role="menu" aria-label={label} className="px-menu" onKeyDown={onKeyDown}
        onToggle={(e) => { const now = e.newState === 'open'; setOpen(now); if (now) place() }}>
        {items.map((it) => <button key={it.label} type="button" role="menuitem" tabIndex={-1} disabled={it.disabled} data-danger={it.danger || undefined} onClick={() => { shut(); it.onSelect() }}>{it.icon && <Icon name={it.icon} />}{it.label}</button>)}
      </div>
    </>
  )
}
