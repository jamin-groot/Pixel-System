import { Button } from '@/components/pixel'
import { Page } from '@/components/site/page'

export const metadata = { title: 'Style' }
export default function Style() {
  return (
    <Page slug="style" title="Style" summary="Calm pages with a few loud objects on them, so a busy screen stays readable." toc={[['surfaces', 'Quiet and loud'], ['type', 'Type'], ['pixel', 'The pixel'], ['space', 'Space'], ['more', 'Colour, motion and touch'], ['words', 'Words']]}>
      <section id="surfaces"><h2>Quiet and loud</h2><p>A dashboard has dozens of boxes on it. If every one had a thick outline, nothing would stand out. So there are three levels, and each part of the system belongs to one.</p>
        <ul><li><b>Surfaces</b> (cards, tables, the app frame) have a thin grey line and small steps.</li><li><b>Fields</b> (inputs, menus, segmented choices) have a 2 px line.</li><li><b>Keys</b> (buttons, switches, sliders) have the full 4 px ink outline and colour.</li></ul>
        <p>Use one large cobalt or gold key per area. In toolbars and tables, use the <code>xs</code> size or an icon button.</p></section>
      <section id="type"><h2>Type</h2><p>Three voices, and they never swap jobs.</p>
        <dl className="voices"><div><dt>Cal Sans names the page</dt><dd className="v-display">Orders this week</dd></div><div><dt>Geist explains, labels and counts</dt><dd>Body text, labels, tables and every number on a dashboard.</dd></div><div><dt>Pixelify Sans gets pressed</dt><dd className="v-press">Insert coin 0123456789</dd></div></dl></section>
      <section id="pixel"><h2>The pixel</h2><p>One interface pixel is 4 screen pixels, set by <code>--px</code>. Outlines are 1 thick, corners step in by 2 and a pressed key sinks by 1. Change the token and a component is redrawn to match.</p>
        <div className="sizes"><Button style={{ '--px': '2px' } as React.CSSProperties}>2px</Button><Button>4px</Button><Button size="lg" style={{ '--px': '6px' } as React.CSSProperties}>6px</Button></div></section>
      <section id="space"><h2>Space</h2><p>Every gap and padding is a multiple of 4 px, from one short list. The closer two things belong, the smaller the step between them.</p>
        <div className="scroll step" tabIndex={0} role="region" aria-label="Spacing tokens"><table><thead><tr><th scope="col">Token</th><th scope="col">Size</th></tr></thead><tbody>
          {([[1, 4, 'A value and its small sign.'], [2, 8, 'An icon and its word. A label and its field.'], [3, 12, 'The sides of small controls. Items in a row.'], [4, 16, 'Between cards. The sides of a phone screen.'], [5, 20, 'Inside cards. Between fields in a form.'], [6, 24, 'Around an app screen on a computer. Inside dialogs.'], [8, 32, 'Between groups.'], [10, 40, 'Room for an icon inside a field.']] as const).map(([n, size, use]) => <tr key={n}><th scope="row"><code>--px-space-{n}</code><span>{use}</span></th><td><span className="ruler"><i style={{ width: size }} />{size} px</span></td></tr>)}
        </tbody></table></div></section>
      <section id="more"><h2>Colour, motion and touch</h2><p>Each has its own page: <a href="/docs/colour">Colour</a>, <a href="/docs/motion">Motion</a>, and <a href="/docs/touch">Touch and phones</a>.</p></section>
      <section id="words"><h2>Words</h2><ul><li>Say the plain thing first: &ldquo;Save game&rdquo;, not &ldquo;Level up your save&rdquo;.</li><li>One joke per screen, and never in an error.</li><li>Use sentence case everywhere.</li></ul></section>
    </Page>
  )
}
