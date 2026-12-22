import { useId, type ReactNode } from 'react'
import { Icon } from './icon'

export type AccordionProps = {
  items: { title: string; content: ReactNode; open?: boolean }[]
  /** Opening one closes the others. */
  single?: boolean
}

/** Native details elements, so the browser's own page search can find what is inside. */
export function Accordion({ items, single }: AccordionProps) {
  const id = useId()
  return (
    <div className="px-accordion">
      {items.map((it) => <details key={it.title} name={single ? id : undefined} open={it.open}><summary><span>{it.title}</span><Icon name="down" scale={1} /></summary><div>{it.content}</div></details>)}
    </div>
  )
}
