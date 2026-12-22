import { Alert, Badge, Button } from '@/components/pixel'
import { Code } from '@/components/site/demo'
import { Page } from '@/components/site/page'

export const metadata = { title: 'Colour' }
const papers: [string, string][] = [['ground', 'The page.'], ['surface', 'Cards, fields and menus.'], ['hover', 'A row or item under the pointer.'], ['sunk', 'Tracks, pressed and selected.']]
const inks: [string, string][] = [['ink', 'Text you must read.'], ['muted', 'Labels and help.'], ['edge', 'Borders of fields, and anything disabled.'], ['hair', 'Thin lines between things. Decoration only.']]
const roles: [string, string, string][] = [['info', 'Under way', 'Links, focus, the current place and work in progress.'], ['good', 'Delivered', 'Finished, healthy, better than before.'], ['warning', 'Waiting', 'Needs a look soon.'], ['danger', 'Cancelled', 'Failed, or cannot be undone.']]
const paints: [string, string][] = [['cobalt', 'The main action.'], ['leaf', 'Yes, on, done.'], ['gold', 'Rewards and small celebrations.'], ['red', 'Actions that destroy, and work that failed.']]
const Flat = ({ items }: { items: [string, string][] }) => <div className="paints">{items.map(([n, u]) => <div key={n}><div className="paint flat" aria-hidden><i style={{ background: `var(--px-${n})` }} /></div><code>--px-{n}</code><p>{u}</p></div>)}</div>

export default function Colour() {
  return (
    <Page slug="colour" title="Colour" summary="Three groups with three jobs: papers to build on, roles that mean something, and paints for things people press." toc={[['papers', 'Papers and inks'], ['roles', 'Roles'], ['paints', 'Paints'], ['charts', 'Charts'], ['contrast', 'Contrast'], ['brand', 'Your own colours']]}>
      <section id="papers"><h2>Papers and inks</h2><p>The neutrals have a little cobalt in them, so greys, outlines and paints look like one family. Every token has its own dark value, chosen for dark screens and measured.</p><Flat items={papers} /><Flat items={inks} /></section>
      <section id="roles"><h2>Roles</h2><p>Use a role when colour carries meaning. The names are the same everywhere: Badge and Alert take <code>info</code>, <code>good</code>, <code>warning</code> and <code>danger</code>.</p>
        <div className="scroll step" tabIndex={0} role="region" aria-label="Colour roles"><table><thead><tr><th scope="col">Token</th><th scope="col">Looks like</th></tr></thead><tbody>{roles.map(([n, word, about]) => <tr key={n}><th scope="row"><code>--px-{n}</code><span>{about}</span></th><td><Badge tone={n as 'info'}>{word}</Badge></td></tr>)}</tbody></table></div>
        <div style={{ marginTop: 24 }}><Alert tone="warning" title="Never colour alone">Add a word or an icon, so the meaning survives colour blindness and grey screens.</Alert></div></section>
      <section id="paints"><h2>Paints</h2><p>Paints come in threes, like enamel: a face, a highlight and a shadow. They belong on keys. A key is painted for how loud it should be, and its label says what it does.</p>
        <div className="paints">{paints.map(([n, u]) => <div key={n}><div className="paint" aria-hidden><i style={{ background: `var(--px-${n}-hi)` }} /><i style={{ background: `var(--px-${n})` }} /><i style={{ background: `var(--px-${n}-lo)` }} /></div><code>--px-{n}</code><p>{u}</p></div>)}</div>
        <div className="sizes"><Button size="sm">Add order</Button><Button size="sm" tone="paper">Not now</Button><Button size="sm" disabled>Sold out</Button></div>
        <p>Anything disabled looks the same everywhere: a sunk face, a grey outline and muted words.</p></section>
      <section id="charts"><h2>Charts</h2><p>Four colours in a fixed order, with their own steps for dark mode. Neighbours were checked for the common kinds of colour blindness. Keep the order, and give a series the same colour everywhere it appears.</p><Flat items={[['chart-1', 'First series.'], ['chart-2', 'Second.'], ['chart-3', 'Third.'], ['chart-4', 'Fourth, and the last.']]} /></section>
      <section id="contrast"><h2>Contrast</h2><ul><li>Ink, muted and all four roles reach 4.5:1 on ground, surface and sunk.</li><li>Ink and each role also reach 4.5:1 on that role&rsquo;s soft tint, which Badge uses.</li><li>Field borders, outlines and chart colours reach 3:1.</li><li>If someone asks their device for more contrast, thin lines get stronger and muted text turns to ink.</li></ul></section>
      <section id="brand"><h2>Your own colours</h2><p>Change the paint for your main action, and the role that marks links and focus. Check white text on the face, and give dark mode a lighter role.</p>
        <Code name="your.css" code={':root {\n  --px-cobalt: #6d28d9;\n  --px-cobalt-hi: #a78bfa;\n  --px-cobalt-lo: #4c1d95;\n  --px-info: #6d28d9;\n}\n[data-theme="dark"] {\n  --px-info: #c4b5fd;\n}'} /></section>
    </Page>
  )
}
