'use client'
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Icon } from './icon'
import type { IconName } from './icons'
import { place, useFollow } from './place'

export type MenuProps = {
  /** Names the menu, and the button when it only shows an icon. */
  label: string
  /** What the button shows. Three dots if left out. */
  children?: ReactNode
  items: MenuItem[]
}
export type MenuItem = { label: string; icon?: IconName; onSelect: () => void; danger?: boolean; disabled?: boolean }

const choices = (list: HTMLElement) => [...list.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')]
/** Arrows, Home, End and letters move through an open menu. */
export function menuKeys(e: KeyboardEvent<HTMLElement>, shut: () => void) {
  const all = choices(e.currentTarget), i = all.indexOf(document.activeElement as HTMLButtonElement)
  const to = { ArrowDown: (i + 1) % all.length, ArrowUp: (Math.max(i, 0) - 1 + all.length) % all.length, Home: 0, End: all.length - 1 }[e.key]
  if (to !== undefined) { e.preventDefault(); all[to]?.focus() }
  if (e.key === 'Tab') shut()
  // Typing a letter jumps to the next item that starts with it.
  if (e.key.length === 1 && e.key !== ' ') [...all.slice(i + 1), ...all.slice(0, i + 1)].find((b) => b.textContent!.toLowerCase().startsWith(e.key.toLowerCase()))?.focus()
}
export const menuItems = (items: MenuItem[], shut: () => void) => items.map((it) => <button key={it.label} type="button" role="menuitem" tabIndex={-1} disabled={it.disabled} data-danger={it.danger || undefined} onClick={() => { shut(); it.onSelect() }}>{it.icon && <Icon name={it.icon} />}{it.label}</button>)

export function Menu({ label, children, items }: MenuProps) {
  const id = useId()
  const button = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)

  // The browser's popover puts the list above everything and closes it on an outside press.
  useFollow(open, button, list, { align: 'end' })
  function shut(focus = true) { list.current?.hidePopover(); if (focus) button.current?.focus() }

  return (
    <>
      <button ref={button} type="button" className={children ? 'px-menu-btn' : 'px-icon-btn'} aria-label={children ? undefined : label} aria-haspopup="menu" aria-expanded={open} popoverTarget={id}>{children ?? <Icon name="more" />}{children && <Icon name="down" scale={1} />}</button>
      <div ref={list} id={id} popover="auto" role="menu" aria-label={label} className="px-menu" onKeyDown={(e) => menuKeys(e, shut)}
        onToggle={(e) => { const now = e.newState === 'open'; setOpen(now); if (now) { place(button.current!, list.current!, { align: 'end' }); choices(list.current!)[0]?.focus() } }}>
        <p className="px-menu-title" aria-hidden>{label}</p>
        {menuItems(items, shut)}
      </div>
    </>
  )
}
