'use client'
import { useEffect, useState, useSyncExternalStore } from 'react'

export type KbdProps = {
  /** Keys joined with +, such as mod+K. "mod" is Command on a Mac and Control elsewhere. */
  keys: string
  /** Goes down when the real keys do. */
  live?: boolean
}
const names: Record<string, [mac: string, other: string, said: string, key: string]> = {
  cmd: ['⌘', 'Win', 'Command', 'Meta'], ctrl: ['⌃', 'Ctrl', 'Control', 'Control'], alt: ['⌥', 'Alt', 'Alt', 'Alt'], shift: ['⇧', 'Shift', 'Shift', 'Shift'], enter: ['↵', 'Enter', 'Enter', 'Enter'], esc: ['Esc', 'Esc', 'Escape', 'Escape'], tab: ['Tab', 'Tab', 'Tab', 'Tab'],
  space: ['Space', 'Space', 'Space', ' '], backspace: ['⌫', 'Backspace', 'Backspace', 'Backspace'], up: ['↑', '↑', 'Up', 'ArrowUp'], down: ['↓', '↓', 'Down', 'ArrowDown'], left: ['←', '←', 'Left', 'ArrowLeft'], right: ['→', '→', 'Right', 'ArrowRight'],
}
const never = () => () => {}

/** Keys as they look on the keyboard in front of you. */
export function Kbd({ keys, live }: KbdProps) {
  const mac = useSyncExternalStore(never, () => /Mac|iPhone|iPad/.test(navigator.platform), () => false)
  const [down, setDown] = useState<string[]>([])
  useEffect(() => {
    if (!live) return
    const press = (e: KeyboardEvent) => setDown((d) => (d.includes(e.key.toLowerCase()) ? d : [...d, e.key.toLowerCase()]))
    // A Mac never says that a letter was let go while Command is held.
    const lift = (e: KeyboardEvent) => setDown((d) => (e.key === 'Meta' ? [] : d.filter((k) => k !== e.key.toLowerCase()))), clear = () => setDown([])
    addEventListener('keydown', press); addEventListener('keyup', lift); addEventListener('blur', clear)
    return () => { removeEventListener('keydown', press); removeEventListener('keyup', lift); removeEventListener('blur', clear) }
  }, [live])
  const list = keys.split('+').map((k) => k.trim().toLowerCase()).map((k) => (k === 'mod' ? (mac ? 'cmd' : 'ctrl') : k))
  return (
    <span className="px-kbd"><span className="px-hidden">{list.map((k) => names[k]?.[2] ?? k.toUpperCase()).join(' ')}</span>
      {list.map((k) => <kbd key={k} aria-hidden data-down={down.includes((names[k]?.[3] ?? k).toLowerCase()) || undefined}>{names[k]?.[mac ? 0 : 1] ?? k.toUpperCase()}</kbd>)}
    </span>
  )
}
