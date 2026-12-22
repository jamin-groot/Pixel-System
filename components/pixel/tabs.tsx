'use client'
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export type TabsProps = { label: string; items: { value: string; label: string; content: ReactNode }[]; defaultValue?: string; onValueChange?: (value: string) => void }

export function Tabs({ label, items, defaultValue, onValueChange }: TabsProps) {
  const id = useId()
  const list = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState(defaultValue ?? items[0].value)

  function pick(i: number, focus = false) {
    setNow(items[i].value)
    onValueChange?.(items[i].value)
    if (focus) (list.current?.children[i] as HTMLElement).focus()
  }
  function onKeyDown(e: KeyboardEvent) {
    const i = items.findIndex((t) => t.value === now)
    const to = { ArrowRight: (i + 1) % items.length, ArrowLeft: (i - 1 + items.length) % items.length, Home: 0, End: items.length - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    pick(to, true)
  }

  return (
    <div className="px-tabs">
      <div role="tablist" aria-label={label} ref={list} onKeyDown={onKeyDown}>
        {items.map((t, i) => (
          <button key={t.value} type="button" role="tab" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={t.value === now} tabIndex={t.value === now ? 0 : -1} onClick={() => pick(i)}>{t.label}</button>
        ))}
      </div>
      {items.map((t, i) => <div key={t.value} role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={t.value !== now} tabIndex={0}>{t.content}</div>)}
    </div>
  )
}
