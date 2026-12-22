import Link from 'next/link'
import type { ReactNode } from 'react'
import { Badge, Icon } from '@/components/pixel'
import { href, pages } from '@/lib/docs'
import { Toc } from './chrome'

export function Page({ slug, title, summary, toc, actions, children }: { slug: string; title: string; summary: string; toc: [string, string][]; actions?: ReactNode; children: ReactNode }) {
  const i = pages.findIndex((p) => p.slug === slug)
  const prev = pages[i - 1], next = pages[i + 1]
  return (
    <>
      <main id="main">
        <article>
          <header className="head">
            <div className="kick"><code>{pages[i].group}</code>
              {prev && <Link href={href(prev.slug)} className="px-btn" data-tone="paper" data-size="xs" data-square aria-label={`Previous: ${prev.title}`}><span className="px-btn-face"><Icon name="left" scale={1} /></span></Link>}
              {next && <Link href={href(next.slug)} className="px-btn" data-tone="paper" data-size="xs" data-square aria-label={`Next: ${next.title}`}><span className="px-btn-face"><Icon name="right" scale={1} /></span></Link>}</div>
            <h1>{title}{pages[i].fresh && <Badge tone="info">New</Badge>}</h1><p className="lead">{summary}</p>{actions && <div className="chips">{actions}</div>}
          </header>
          {children}
        </article>
        <nav className="pager" aria-label="Previous and next">
          {prev ? <Link href={href(prev.slug)} className="step"><small>Previous</small>{prev.title}</Link> : <span />}
          {next && <Link href={href(next.slug)} className="step"><small>Next</small>{next.title}</Link>}
        </nav>
      </main>
      <Toc items={toc} />
    </>
  )
}
