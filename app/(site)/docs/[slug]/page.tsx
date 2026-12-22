import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Accordion, Icon } from '@/components/pixel'
import { Copy } from '@/components/site/copy'
import { Code, Demo } from '@/components/site/demo'
import { Install } from '@/components/site/install'
import { Page } from '@/components/site/page'
import { docs, markdown, site } from '@/lib/docs'
import { demoSource, pixelSource } from '@/lib/source'

export const dynamicParams = false
export const generateStaticParams = () => docs.map((d) => ({ slug: d.slug }))
type Props = { params: Promise<{ slug: string }> }
const find = async (p: Props['params']) => { const { slug } = await p; return docs.find((d) => d.slug === slug) ?? notFound() }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = await find(params)
  return { title: d.title, description: d.summary }
}

export default async function ComponentPage({ params }: Props) {
  const d = await find(params)
  const toc: [string, string][] = [['installation', 'Installation'], ['usage', 'Usage'], ...(d.examples.length ? [['examples', 'Examples'] as [string, string]] : []), ['props', 'API reference'], ['accessibility', 'Accessibility']]
  return (
    <Page slug={d.slug} title={d.title} summary={d.summary} toc={toc}
      actions={<><Copy text={markdown(d, demoSource)}>Copy page</Copy><a className="px-btn" data-tone="paper" data-size="xs" href={`/md/${d.slug}.md`}><span className="px-btn-face"><Icon name="edit" scale={1} />Markdown</span></a></>}>
      <Demo name={d.slug} code={demoSource(d.slug)} tall wide={d.wide} />
      <div className="fit step"><div><h2>Use it for</h2><ul>{d.use.map((x) => <li key={x}><Icon name="check" scale={1} />{x}</li>)}</ul></div><div><h2>Not for</h2><ul>{d.not.map((x) => <li key={x}><Icon name="close" scale={1} />{x}</li>)}</ul></div></div>
      <section id="installation"><h2>Installation</h2>
        <Install name={d.slug} />
        <p>{site.onNpm ? 'This adds' : 'Copy'} the files below to <code>components/pixel/</code>. Then import <code>pixel.css</code> once near the root, as <a href="/docs/installation">Installation</a> shows.{site.onNpm && ' You can also copy them by hand.'}</p>
        <div className="files"><Accordion items={d.needs.map((f) => ({ title: f, content: <Code name={f} code={pixelSource(f)} /> }))} /></div>
      </section>
      <section id="usage"><h2>Usage</h2><Code name="app.tsx" code={d.usage} /></section>
      {d.examples.length > 0 && <section id="examples"><h2>Examples</h2>{d.examples.map((e) => { return <div key={e.demo}><h3>{e.title}</h3><p>{e.text}</p><Demo name={e.demo} code={demoSource(e.demo)} wide={d.wide} /></div> })}</section>}
      <section id="props"><h2>API reference</h2>
        <div className="scroll step" tabIndex={0} role="region" aria-label="Props table"><table><thead><tr><th scope="col">Prop</th><th scope="col">Type</th><th scope="col">Default</th></tr></thead>
          <tbody>{d.props.map(([n, t, f, about]) => <tr key={n}><th scope="row"><code>{n}</code><span>{about}</span></th><td><code>{t}</code></td><td><code>{f}</code></td></tr>)}</tbody></table></div>
      </section>
      <section id="accessibility"><h2>Accessibility</h2><ul>{d.a11y.map((x) => <li key={x}>{x}</li>)}</ul></section>
    </Page>
  )
}
