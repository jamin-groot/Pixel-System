'use client'
import { useId, useRef, useState, type ReactNode } from 'react'
import { Icon } from './icon'
import type { IconName } from './icons'
import { place, useFollow } from './place'

export type PopoverProps = {
  /** Heads the panel, and names the button when it only shows an icon. */
  title: string
  /** What the button shows. */
  button?: ReactNode
  icon?: IconName
  align?: 'start' | 'end'
  /** Pass a function to get one that closes the panel. */
  children: ReactNode | ((close: () => void) => ReactNode)
}

/** A small panel beside its button. The page behind stays usable. */
export function Popover({ title, button, icon, align = 'start', children }: PopoverProps) {
  const id = useId()
  const by = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  useFollow(open, by, panel, { align })
  function shut() { panel.current?.hidePopover(); by.current?.focus() }
  return (
    <>
      <button ref={by} type="button" className={button ? 'px-menu-btn' : 'px-icon-btn'} aria-label={button ? undefined : title} aria-haspopup="dialog" aria-expanded={open} popoverTarget={id}>
        {icon && <Icon name={icon} active={open} />}{button}{button && <Icon name="down" scale={1} />}
      </button>
      <div ref={panel} id={id} popover="auto" role="dialog" aria-labelledby={`${id}t`} className="px-menu px-pop" data-scroll tabIndex={-1}
        onToggle={(e) => {
          const now = e.newState === 'open'
          setOpen(now)
          if (!now) return
          place(by.current!, panel.current!, { align })
          // Start in the first field, but not on touch screens, where the keyboard would cover the panel.
          const first = matchMedia('(pointer: coarse)').matches ? null : panel.current!.querySelector<HTMLElement>('.px-pop-body :is(input, select, textarea, button, a[href])')
          ;(first ?? panel.current!).focus()
        }}>
        <div className="px-pop-in"><header><h2 id={`${id}t`}>{title}</h2><button type="button" className="px-icon-btn" aria-label="Close" onClick={shut}><Icon name="close" scale={1} /></button></header>
          <div className="px-pop-body">{typeof children === 'function' ? children(shut) : children}</div></div>
      </div>
    </>
  )
}
