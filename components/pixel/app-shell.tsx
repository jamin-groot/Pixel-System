'use client'
import { useRef, type ElementType, type ReactNode } from 'react'
import { Icon } from './icon'
import type { IconName } from './icons'

export type ShellItem = { label: string; icon: IconName; href?: string; onSelect?: () => void; current?: boolean; count?: number }
export type AppShellProps = {
  /** Name and logo, top left. */
  brand: ReactNode
  nav: { label?: string; items: ShellItem[] }[]
  /** Page title, at the left of the top bar. */
  title: ReactNode
  /** Search, filters or the main action, at the right of the top bar. */
  actions?: ReactNode
  /** Pinned to the foot of the sidebar: usually who is signed in. */
  footer?: ReactNode
  /** Your router's link, for example next/link. */
  linkAs?: ElementType
  children: ReactNode
}

export function AppShell({ brand, nav, title, actions, footer, linkAs: Link = 'a', children }: AppShellProps) {
  const drawer = useRef<HTMLDialogElement>(null)
  const menu = (
    <>
      <nav aria-label="Main">
        {nav.map((group, g) => (
          <div key={g} className="px-shell-group">
            {group.label && <p>{group.label}</p>}
            {group.items.map((it) => {
              const inside = <><Icon name={it.icon} active={it.current} /><span>{it.label}</span>{it.count !== undefined && <b>{it.count}</b>}</>
              const go = () => { drawer.current?.close(); it.onSelect?.() }
              const shared = { className: 'px-shell-link', 'aria-current': it.current ? ('page' as const) : undefined, onClick: go }
              return it.href ? <Link key={it.label} href={it.href} {...shared}>{inside}</Link> : <button key={it.label} type="button" {...shared}>{inside}</button>
            })}
          </div>
        ))}
      </nav>
      {footer && <div className="px-shell-foot">{footer}</div>}
    </>
  )
  // On phones the first group also sits at the bottom, if it is short enough to fit.
  const main = nav[0]?.items ?? []
  return (
    <div className="px-shell"><div className="px-shell-grid">
      <aside className="px-shell-side"><div className="px-shell-brand">{brand}</div>{menu}</aside>
      <div className="px-shell-body">
        <header className="px-shell-top">
          <button type="button" className="px-icon-btn px-shell-menu" aria-label="Open menu" onClick={() => drawer.current?.showModal()}><Icon name="menu" /></button>
          <div className="px-shell-title">{title}</div>
          {actions && <div className="px-shell-actions">{actions}</div>}
        </header>
        <div className="px-shell-main">{children}</div>
        {main.length > 1 && main.length < 6 && (
          <nav className="px-shell-bar" aria-label="Quick">
            {main.map((it) => {
              const inside = <><Icon name={it.icon} active={it.current} /><span>{it.label}</span>{!!it.count && <b>{it.count}</b>}</>
              const shared = { className: 'px-shell-tab', 'aria-current': it.current ? ('page' as const) : undefined, onClick: it.onSelect }
              return it.href ? <Link key={it.label} href={it.href} {...shared}>{inside}</Link> : <button key={it.label} type="button" {...shared}>{inside}</button>
            })}
          </nav>
        )}
      </div>
      <dialog ref={drawer} className="px-drawer" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        <div><div className="px-shell-brand">{brand}<button type="button" className="px-icon-btn" aria-label="Close menu" onClick={() => drawer.current?.close()}><Icon name="close" /></button></div>{menu}</div>
      </dialog>
    </div></div>
  )
}
