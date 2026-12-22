'use client'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Icon } from './icon'
import { useHold } from './motion'

export type DialogProps = {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  /** Buttons. Put the main one last. */
  actions?: ReactNode
}

export function Dialog({ open, onClose, title, children, actions }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const id = useId()
  const shown = useHold(open, { title, children, actions })
  useEffect(() => {
    if (open && !ref.current!.open) {
      ref.current!.showModal()
      // A form starts in its first field. Not on touch screens, where the keyboard would cover it.
      if (!matchMedia('(pointer: coarse)').matches) ref.current!.querySelector<HTMLElement>('.px-dialog-body :is(input, select, textarea)')?.focus()
    }
    if (!open && ref.current!.open) ref.current!.close()
  }, [open])
  return (
    <dialog ref={ref} className="px-dialog" aria-labelledby={id} onClose={onClose} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      {shown && <div><header><h2 id={id}>{shown.title}</h2><button type="button" className="px-icon-btn" aria-label="Close" onClick={() => ref.current?.close()}><Icon name="close" /></button></header>
        <div className="px-dialog-body">{shown.children}</div>{shown.actions && <footer>{shown.actions}</footer>}</div>}
    </dialog>
  )
}
