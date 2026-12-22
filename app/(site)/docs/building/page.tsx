import Link from 'next/link'
import { Code, Demo } from '@/components/site/demo'
import { Page } from '@/components/site/page'
import Screen from '@/demos/screen'
import { demoSource } from '@/lib/source'

export const metadata = { title: 'Building a screen' }
export default function Building() {
  return (
    <Page slug="building" title="Building a screen" summary="From an empty file to a working screen in four steps." toc={[['result', 'What you will build'], ['frame', '1. The frame'], ['content', '2. The content'], ['action', '3. The action'], ['states', '4. The other states']]}>
      <section id="result"><h2>What you will build</h2><p>A kitchen screen that lists tonight&rsquo;s orders. Press Ready on one, and the count, the status and the message all follow. The Code tab has the whole file.</p>
        <Demo name="screen" code={demoSource('screen')} wide><Screen /></Demo></section>
      <section id="frame"><h2>1. The frame</h2><p><Link href="/docs/app-shell">App shell</Link> gives you the sidebar, the top bar and the phone menu. Start with it, even when there is only one place to go.</p>
        <Code name="kitchen.tsx" code={'<AppShell brand="Kitchen" title={<h1>Orders</h1>}\n  nav={[{ items: [{ label: \'Orders\', icon: \'box\', href: \'/\', current: true }] }]}>\n  {/* the screen goes here */}\n</AppShell>'} /></section>
      <section id="content"><h2>2. The content</h2><p>Put the number people look for first in a <Link href="/docs/stat">Stat</Link>, then the detail in a <Link href="/docs/table">Table</Link>. Each subject gets its own <Link href="/docs/card">Card</Link>. A table card is <code>flush</code>, so its lines reach the edges.</p>
        <Code name="kitchen.tsx" code={'<Card><Stat label="Still to cook" value={waiting} /></Card>\n<Card title="Tonight" flush>\n  <Table label="Tonight\'s orders" rows={orders} rowKey={(o) => o.id} columns={columns} />\n</Card>'} /></section>
      <section id="action"><h2>3. The action</h2><p>Buttons inside rows are small and paper coloured, so ten of them do not shout. Say what happened with a <Link href="/docs/toast">Toast</Link>. If the action cannot be undone, ask first with a <Link href="/docs/dialog">Dialog</Link>.</p>
        <Code name="kitchen.tsx" code={'<Button size="xs" tone="paper" onClick={() => finish(o.id)}>Ready</Button>\n\n<Toast open={!!news} onClose={() => setNews(\'\')}>{news}</Toast>'} /></section>
      <section id="states"><h2>4. The other states</h2><p>A screen is finished when it also works on a bad day.</p>
        <ul><li><b>Loading.</b> Show <Link href="/docs/empty">Skeleton</Link> in the shape of what is coming.</li><li><b>Nothing there.</b> Give the table an <Link href="/docs/empty">Empty</Link> that says what to do next.</li><li><b>Something broke.</b> Put an <Link href="/docs/alert">Alert</Link> above the content, and keep the old data on screen if you have it.</li></ul>
        <p>For filters, charts and forms working together, open the <Link href="/example">example app</Link>.</p></section>
    </Page>
  )
}
