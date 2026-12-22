'use client'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { Icon } from './icon'
import type { IconName } from './icons'

export type TreeItem = { id: string; label: string; icon?: IconName; /** A count or a state, at the right. */ note?: string; children?: TreeItem[] }
export type TreeProps = {
  /** Names the tree for screen readers. */
  label: string
  items: TreeItem[]
  /** The id of the chosen one. */
  value?: string
  onValueChange?: (id: string) => void
  /** Ids that start open. */
  defaultOpen?: string[]
}

/** Things inside things. One tab stop, then arrow keys. */
export function Tree({ label, items, value, onValueChange, defaultOpen = [] }: TreeProps) {
  const id = useId(), box = useRef<HTMLUListElement>(null)
  const [open, setOpen] = useState(() => new Set(defaultOpen)), [inner, setInner] = useState(value), [at, setAt] = useState<string>()
  const now = value ?? inner
  // Only what can be seen, from top to bottom.
  const flat: { item: TreeItem; up?: string }[] = []
  const walk = (list: TreeItem[], up?: string) => list.forEach((item) => { flat.push({ item, up }); if (item.children && open.has(item.id)) walk(item.children, item.id) })
  walk(items)
  const seen = (x?: string) => flat.some((f) => f.item.id === x), stop = seen(at) ? at : seen(now) ? now : items[0]?.id

  function flip(x: string, to: boolean) { setOpen((o) => { const n = new Set(o); if (to) n.add(x); else n.delete(x); return n }) }
  function go(x?: string) { if (x === undefined) return; setAt(x); box.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(x)}"]`)?.focus() }
  function pick(item: TreeItem) { setAt(item.id); if (item.children) flip(item.id, !open.has(item.id)); else { setInner(item.id); onValueChange?.(item.id) } }
  function onKeyDown(e: KeyboardEvent) {
    const i = flat.findIndex((f) => f.item.id === stop), { item, up } = flat[i], is = open.has(item.id)
    const act = {
      ArrowDown: () => go(flat[i + 1]?.item.id), ArrowUp: () => go(flat[i - 1]?.item.id), Home: () => go(flat[0].item.id), End: () => go(flat[flat.length - 1].item.id),
      ArrowRight: () => { if (item.children) { if (is) go(item.children[0]?.id); else flip(item.id, true) } },
      ArrowLeft: () => { if (item.children && is) flip(item.id, false); else go(up) },
      Enter: () => pick(item), ' ': () => pick(item),
    }[e.key]
    if (act) { e.preventDefault(); act() }
    else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) go([...flat.slice(i + 1), ...flat.slice(0, i + 1)].find((f) => f.item.label.toLowerCase().startsWith(e.key.toLowerCase()))?.item.id)
  }
  const draw = (list: TreeItem[], deep: number) => list.map((item) => {
    const is = open.has(item.id), key = `${id}${item.id}`
    return (
      <li key={item.id} role="treeitem" data-id={item.id} tabIndex={item.id === stop ? 0 : -1} aria-level={deep} aria-labelledby={item.note ? `${key} ${key}n` : key} aria-expanded={item.children ? is : undefined} aria-selected={item.children ? undefined : item.id === now}>
        <div className="px-tree-row" data-on={(!item.children && item.id === now) || undefined} onClick={() => { pick(item); go(item.id) }}>
          {item.children ? <Icon name="right" scale={1} className="px-tree-turn" move={false} /> : <i />}
          <Icon name={item.icon ?? (item.children ? 'folder' : 'file')} active={item.children ? is : item.id === now} />
          <span id={key}>{item.label}</span>{item.note && <small id={`${key}n`}>{item.note}</small>}
        </div>
        {item.children && <div className="px-fold" data-open={is || undefined} inert={!is}><div><ul role="group">{draw(item.children, deep + 1)}</ul></div></div>}
      </li>
    )
  })
  return <ul ref={box} role="tree" aria-label={label} className="px-tree" onKeyDown={onKeyDown}>{draw(items, 1)}</ul>
}
