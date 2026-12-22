import Link from 'next/link'
import { Icon } from '@/components/pixel'
import { Page } from '@/components/site/page'
import { PlayButton, Stage } from '@/components/site/stage'
import { docs } from '@/lib/docs'

export const metadata = { title: 'Introduction' }
export default function Introduction() {
  return (
    <Page slug="" title="Introduction" summary="Pixel-art React components for building real dashboards and apps. The page stays calm, and the controls come alive." toc={[['components', 'Components'], ['how', 'How it works'], ['build', 'Building an app'], ['rule', 'The one rule']]}
      actions={<><Link className="px-btn" data-tone="paper" data-size="xs" href="/example"><span className="px-btn-face"><Icon name="chart" scale={1} />Open the example app</span></Link><Link className="px-btn" data-tone="paper" data-size="xs" href="/docs/installation"><span className="px-btn-face"><Icon name="download" scale={1} />Install</span></Link></>}>
      <div className="gallery" id="components">
        {docs.map((d) => { return (
          <article key={d.slug} className="tile" data-wide={d.wide || undefined}><PlayButton name={d.title} /><Stage name={d.slug} title={d.title} wide={d.wide} />
            <Link href={`/docs/${d.slug}`}><span><b>{d.title}</b><small>{d.summary}</small></span><i><Icon name="right" scale={1} /></i></Link></article>
        ) })}
      </div>
      <section id="how"><h2>How it works</h2><ul>
        <li><b>Quiet surfaces, loud controls.</b> Cards, tables and pages use thin grey lines and clear type, so numbers stay readable. Things you press get the colour.</li>
        <li><b>Native underneath.</b> Buttons, inputs, dialogs and menus are the browser&rsquo;s own, so keyboards, forms and screen readers work as they always have.</li>
        <li><b>Your code.</b> Copy the folder. There is no package, no theme provider and nothing to configure.</li></ul></section>
      <section id="build"><h2>Building an app</h2><p>Start with <Link href="/docs/app-shell">App shell</Link> for the frame, put <Link href="/docs/stat">Stat</Link>, <Link href="/docs/line-chart">Line chart</Link> and <Link href="/docs/table">Table</Link> inside <Link href="/docs/card">Card</Link>, then add <Link href="/docs/dialog">Dialog</Link> and <Link href="/docs/toast">Toast</Link> for the work itself. <Link href="/docs/building">Building a screen</Link> goes through it step by step. The <Link href="/example">example app</Link> is built from these parts and nothing else.</p></section>
      <section id="rule"><h2>The one rule</h2><p>Never blur a pixel. Sprites and icons grow in whole numbers, and corners are steps. If an edge looks soft once it has stopped moving, something is wrong.</p></section>
    </Page>
  )
}
