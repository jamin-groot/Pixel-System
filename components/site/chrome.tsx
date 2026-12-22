'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Badge, Icon, Sprite } from '@/components/pixel'
import { Frameworks, GitHubLogo } from './marks'
import { groups, href, pages, site } from '@/lib/docs'

const repo = 'https://github.com/jamin-groot/Pixel-System'

export function ThemeToggle() {
  function flip() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('theme', next) } catch {}
  }
  return (
    <button type="button" className="px-icon-btn" onClick={flip} aria-label="Switch between light and dark">
      <span className="when-light"><Sprite name="sun" scale={2} /></span><span className="when-dark"><Sprite name="moon" scale={2} /></span>
    </button>
  )
}

export function Nav({ onPick }: { onPick?: () => void }) {
  const path = usePathname()
  return (
    <nav aria-label="Docs" className="nav">
      <div><h2>Framework</h2><Frameworks /></div>
      {groups.map((group) => (
        <div key={group}>
          <h2>{group}</h2>
          <ul>{pages.filter((p) => p.group === group).map((p) => <li key={p.slug}><Link href={href(p.slug)} onClick={onPick} aria-current={path === href(p.slug) ? 'page' : undefined}><span>{p.title}</span>{p.fresh && <Badge tone="info">New</Badge>}</Link></li>)}</ul>
        </div>
      ))}
    </nav>
  )
}

export function WhatsNew() {
  return <Link href="/docs/changelog" className="news step"><i />What&rsquo;s new<code>v{site.version}</code><Icon name="right" scale={1} /></Link>
}

const Brand = () => <Link href="/" className="brand"><Sprite name="duck" scale={2} /><span><b>{site.name}</b><small>v{site.version}</small></span></Link>

export function Header() {
  const path = usePathname()
  const drawer = useRef<HTMLDialogElement>(null)
  const group = pages.find((p) => href(p.slug) === path)?.group, guide = group === 'Get started'
  const links: [string, string, boolean][] = [['Docs', '/docs', guide && path !== '/docs/ai'], ['Components', '/docs/button', !!group && !guide], ['For AI', '/docs/ai', path === '/docs/ai'], ['Example app', '/example', false]]
  const shut = () => drawer.current?.close()
  return (
    <header className="top">
      <div className="frame top-in">
        <Brand />
        <nav aria-label="Site" className="pill step">{links.map(([l, h, on]) => <Link key={l} href={h} data-on={on || undefined}>{l}</Link>)}</nav>
        <div className="top-end"><a className="px-icon-btn gh" href={repo} aria-label="Pixel-System on GitHub"><GitHubLogo /></a><ThemeToggle />
          <button type="button" className="px-icon-btn menu-btn" aria-label="Open menu" onClick={() => drawer.current?.showModal()}><Icon name="menu" /></button></div>
      </div>
      <dialog ref={drawer} className="px-drawer" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && shut()}>
        <div><div className="px-shell-brand">{site.name}<button type="button" className="px-icon-btn" aria-label="Close menu" onClick={shut}><Icon name="close" /></button></div>
          <Nav onPick={shut} /><Link className="drawer-link" href="/example">Example app</Link><a className="drawer-link" href={repo}>GitHub</a></div>
      </dialog>
    </header>
  )
}

export function Toc({ items }: { items: [id: string, label: string][] }) {
  const [now, setNow] = useState(items[0]?.[0] ?? '')
  useEffect(() => {
    const check = () => {
      const passed = items.filter(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? 1e9) < 160)
      setNow((passed.at(-1) ?? items[0])?.[0] ?? '')
    }
    check()
    addEventListener('scroll', check, { passive: true })
    return () => removeEventListener('scroll', check)
  }, [items])
  return (
    <aside className="toc" aria-label="On this page"><h2>On this page</h2>
      <ul>{items.map(([id, label]) => <li key={id}><a href={`#${id}`} aria-current={now === id ? 'true' : undefined}>{label}</a></li>)}</ul>
      <a className="back" href="#main"><Icon name="up" scale={1} />Back to top</a>
      <Link href="/example" className="promo step"><span>Example app<Icon name="right" scale={1} /></span><Sprite name="burger" scale={4} /><small>A dashboard built only from these parts</small></Link>
    </aside>
  )
}

export function Footer() {
  const list = (title: string, items: [string, string][]) => <div key={title}><h2>{title}</h2><ul>{items.map(([l, h]) => <li key={l}><Link href={h}>{l}</Link></li>)}</ul></div>
  const of = (...g: string[]) => pages.filter((p) => g.includes(p.group)).map((p): [string, string] => [p.title, href(p.slug)])
  return (
    <footer className="foot">
      <div className="frame foot-in">
        <div><Brand /><p>Pixel-art React components for dashboards and apps.</p></div>
        {list('Docs', of('Get started'))}
        {list('AI and app', of('AI', 'App', 'Feedback'))}
        {list('Data and controls', of('Data', 'Actions', 'Inputs'))}
      </div>
      <div className="foot-end"><div className="frame"><span><a href={`${repo}/blob/main/LICENSE`}>MIT licensed</a>. Started by <a className="who" href="https://github.com/jamin-groot">jamin-groot</a></span><code>React · CSS · Pixels</code></div></div>
    </footer>
  )
}
