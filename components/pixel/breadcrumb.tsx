'use client'
import { useEffect, useRef, useState } from 'react'
import { Icon } from './icon'
import type { IconName } from './icons'

export type BreadcrumbProps = {
  /** From the top down. The last one is the page people are on. */
  items: { label: string; href?: string; icon?: IconName }[]
  /** Longer trails fold their middle away. */
  max?: number
}

/** The way back up. */
export function Breadcrumb({ items, max = 4 }: BreadcrumbProps) {
  const [all, setAll] = useState(false), list = useRef<HTMLOListElement>(null)
  const fold = !all && items.length > max, tail = Math.max(1, max - 2)
  // The dots are gone once pressed, so take the keyboard to the first place they hid.
  useEffect(() => { if (all) list.current?.querySelector<HTMLElement>('[data-new] a')?.focus() }, [all])
  const shown = items.map((it, i) => ({ ...it, i })).filter(({ i }) => !fold || i === 0 || i >= items.length - tail)
  return (
    <nav className="px-crumbs" aria-label="Breadcrumb">
      <ol ref={list}>
        {shown.map(({ label, href, icon, i }) => {
          const last = i === items.length - 1, what = <>{icon && <Icon name={icon} active={last} />}<span>{label}</span></>
          return [
            fold && i === items.length - tail && <li key="more"><Icon name="right" scale={1} /><button type="button" className="px-icon-btn" aria-label={`Show ${items.length - tail - 1} more`} onClick={() => setAll(true)}><Icon name="more" scale={1} /></button></li>,
            <li key={i} data-new={all && i > 0 && i < items.length - tail ? '' : undefined}>{i > 0 && <Icon name="right" scale={1} />}{last ? <span aria-current="page">{what}</span> : href ? <a href={href}>{what}</a> : <span>{what}</span>}</li>,
          ]
        })}
      </ol>
    </nav>
  )
}
