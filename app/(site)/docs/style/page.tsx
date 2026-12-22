import { Button } from '@/components/pixel'
import { Page } from '@/components/site/page'

export const metadata = { title: 'Style' }
const paints: [string, string][] = [['cobalt', 'Main actions, links and the current place.'], ['leaf', 'Yes, on, growing, done.'], ['gold', 'Rewards and small celebrations.'], ['red', 'Hearts, and actions that destroy.']]
const papers: [string, string][] = [['ground', 'The page.'], ['surface', 'Things resting on the page.'], ['sunk', 'Troughs and tracks.'], ['ink', 'Text and outlines.']]
export default function Style() {
  return (
    <Page slug="style" title="Style" summary="Calm pages with a few loud objects on them, so a busy screen stays readable." toc={[['colour', 'Colour'], ['surfaces', 'Quiet and loud'], ['charts', 'Chart colours'], ['type', 'Type'], ['pixel', 'The pixel'], ['motion', 'Motion'], ['words', 'Words']]}>
      <section id="colour"><h2>Colour</h2><p>Paints come in threes, like enamel: a face, a highlight and a shadow. Use them on things people can touch. Leave the page to paper and ink.</p>
        <div className="paints">{paints.map(([n, u]) => <div key={n}><div className="paint" aria-hidden><i style={{ background: `var(--px-${n}-hi)` }} /><i style={{ background: `var(--px-${n})` }} /><i style={{ background: `var(--px-${n}-lo)` }} /></div><code>--px-{n}</code><p>{u}</p></div>)}</div>
        <div className="paints">{papers.map(([n, u]) => <div key={n}><div className="paint flat" aria-hidden><i style={{ background: `var(--px-${n})` }} /></div><code>--px-{n}</code><p>{u}</p></div>)}</div></section>
      <section id="surfaces"><h2>Quiet and loud</h2><p>A dashboard has dozens of boxes on it. If every one had a thick outline, nothing would stand out. So there are three levels, and each part of the system belongs to one.</p>
        <ul><li><b>Surfaces</b> (cards, tables, the app frame) have a thin grey line and small steps.</li><li><b>Fields</b> (inputs, menus, segmented choices) have a 2 px line.</li><li><b>Keys</b> (buttons, switches, sliders) have the full 4 px ink outline and colour.</li></ul>
        <p>Use one large cobalt or gold key per area. In toolbars and tables, use the <code>xs</code> size or an icon button.</p></section>
      <section id="charts"><h2>Chart colours</h2><p>Four colours in a fixed order, with their own steps for dark mode. Neighbours were checked for the common kinds of colour blindness. Keep the order, and give a series the same colour everywhere it appears.</p>
        <div className="paints">{[1, 2, 3, 4].map((n) => <div key={n}><div className="paint flat" aria-hidden><i style={{ background: `var(--px-chart-${n})` }} /></div><code>--px-chart-{n}</code></div>)}</div></section>
      <section id="type"><h2>Type</h2><p>Three voices, and they never swap jobs.</p>
        <dl className="voices"><div><dt>Cal Sans names the page</dt><dd className="v-display">Orders this week</dd></div><div><dt>Geist explains, labels and counts</dt><dd>Body text, labels, tables and every number on a dashboard.</dd></div><div><dt>Pixelify Sans gets pressed</dt><dd className="v-press">Insert coin 0123456789</dd></div></dl></section>
      <section id="pixel"><h2>The pixel</h2><p>One interface pixel is 4 screen pixels, set by <code>--px</code>. Outlines are 1 thick, corners step in by 2 and a pressed key sinks by 1. Change the token and a component is redrawn to match.</p>
        <div className="sizes"><Button style={{ '--px': '2px' } as React.CSSProperties}>2px</Button><Button>4px</Button><Button size="lg" style={{ '--px': '6px' } as React.CSSProperties}>6px</Button></div></section>
      <section id="motion"><h2>Motion</h2><ul><li>Everything moves in frames, using <code>steps()</code>. Nothing eases, fades or blurs.</li><li>Movement answers a person. Nothing loops on an idle page.</li><li>With reduced motion on, things simply arrive.</li></ul></section>
      <section id="words"><h2>Words</h2><ul><li>Say the plain thing first: &ldquo;Save game&rdquo;, not &ldquo;Level up your save&rdquo;.</li><li>One joke per screen, and never in an error.</li><li>Use sentence case everywhere.</li></ul></section>
    </Page>
  )
}
