'use client'
import { useId, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Beam } from './beam'
import { Icon } from './icon'
import { Voice } from './voice'

export type ComposerProps = {
  /** Names the field. Not shown. */
  label?: string
  placeholder?: string
  onSend: (text: string) => void
  /** An answer is on its way: light goes round the edge and Send turns into Stop. */
  busy?: boolean
  onStop?: () => void
  /** Shows the microphone. Called with true to start and false to stop. */
  onListen?: (on: boolean) => void
  listening?: boolean
  /** How loud it is, for the moving columns. See Voice. */
  level?: number | (() => number)
  value?: string
  onValueChange?: (text: string) => void
  /** Small controls at the left, such as attaching a file or choosing a model. */
  children?: ReactNode
}

/** Where people write to an assistant. Enter sends, Shift and Enter starts a new line. */
export function Composer({ label = 'Message', placeholder = 'Ask for anything', onSend, busy, onStop, onListen, listening = false, level, value, onValueChange, children }: ComposerProps) {
  const id = useId(), field = useRef<HTMLTextAreaElement>(null), [inner, setInner] = useState('')
  const text = value ?? inner, set = (t: string) => { setInner(t); onValueChange?.(t) }, ready = !!text.trim() && !busy
  useLayoutEffect(() => { const el = field.current!; el.style.height = 'auto'; el.style.height = `${Math.min(el.scrollHeight, 200)}px` }, [text])
  function send(e?: FormEvent) { e?.preventDefault(); if (!ready) return; if (listening) onListen?.(false); onSend(text.trim()); set(''); field.current?.focus() }
  return (
    <Beam active={!!busy} step={4}>
      <form className="px-composer px-card" onSubmit={send} onPointerDown={(e) => { if (!(e.target as Element).closest('button, textarea, input, select, label, [role=listbox]')) { e.preventDefault(); field.current?.focus() } }}>
        <label htmlFor={id} className="px-hidden">{label}</label>
        <textarea ref={field} id={id} rows={1} value={text} placeholder={listening ? 'Listening' : placeholder} onChange={(e) => set(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send() } }} />
        {onListen && <div className="px-fold" data-open={listening || undefined}><div>{listening && <Voice level={level} height={40} />}</div></div>}
        <div className="px-composer-bar"><div>{children}</div>
          {onListen && <button type="button" className="px-icon-btn" aria-label="Speak" aria-pressed={listening} onClick={() => onListen(!listening)}><Icon name="microphone" active={listening} /></button>}
          {busy && onStop ? <button key="stop" type="button" className="px-send" data-stop aria-label="Stop" onClick={onStop}><Icon name="stop" active /></button> : <button key="send" type="submit" className="px-send" aria-label="Send" disabled={!ready}><Icon name="arrowUp" /></button>}
        </div>
      </form>
    </Beam>
  )
}
