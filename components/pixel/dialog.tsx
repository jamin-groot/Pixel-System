'use client'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { Icon } from './icon'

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
  useEffect(() => {
    if (open && !ref.current!.open) {
      ref.current!.showModal()
      // A form starts in its first field, not on the close button.
      ref.current!.querySelector<HTMLElement>('.px-dialog-body :is(input, select, textarea)')?.focus()
    }
    if (!open && ref.current!.open) ref.current!.close()
  }, [open])
  return (
    <dialog ref={ref} className="px-dialog" aria-labelledby={id} onClose={onClose} onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
      {open && <div><header><h2 id={id}>{title}</h2><button type="button" className="px-icon-btn" aria-label="Close" onClick={() => ref.current?.close()}><Icon name="close" /></button></header>
        <div className="px-dialog-body">{children}</div>{actions && <footer>{actions}</footer>}</div>}
    </dialog>
  )
}
