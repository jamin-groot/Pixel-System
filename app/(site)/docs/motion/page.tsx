import { Code, Demo } from '@/components/site/demo'
import { Page } from '@/components/site/page'
import { demoSource } from '@/lib/source'

export const metadata = { title: 'Motion' }
const times: [string, string, string][] = [['press', '80 ms, 1 frame', 'A key going down or up. Even a quick tap shows it.'], ['move', '160 ms, 4 frames', 'A marker sliding, a switch crossing, a block growing.'], ['in', '240 ms, 6 frames', 'Dialogs, drawers and toasts arriving.'], ['out', '120 ms, 3 frames', 'The same things leaving, in half the time.']]
const states: [string, string][] = [['Hover', 'Keys lift and their sprite plays. Quiet controls darken. Only where there is a real pointer.'], ['Press', 'Keys sink by one pixel. Icons drop with them.'], ['Focus', 'A solid ring, for keyboards only.'], ['Selected', 'One marker slides to the choice in Tabs and Segmented.'], ['Busy', 'Three dots march. Focus stays where it was.'], ['Done', 'A tick is drawn one pixel at a time.'], ['Failed', 'A short shake. Fields with a new error do the same.'], ['Loading', 'Skeletons march until the content arrives.'], ['Disabled', 'Sunk, grey and still.']]
export default function Motions() {
  return (
    <Page slug="motion" title="Motion" summary="Everything moves in frames, like a sprite. Nothing eases, fades or blurs." toc={[['try', 'Try it'], ['times', 'Four timings'], ['states', 'What each state does'], ['rules', 'Rules'], ['reduced', 'Reduced motion']]}>
      <section id="try"><h2>Try it</h2><p>Press, slide, fail and open. The timings are shared, so parts that have never met still feel related.</p><Demo name="motion" code={demoSource('motion')} /></section>
      <section id="times"><h2>Four timings</h2>
        <div className="scroll step" tabIndex={0} role="region" aria-label="Motion tokens"><table><thead><tr><th scope="col">Token</th><th scope="col">Value</th></tr></thead><tbody>{times.map(([n, v, about]) => <tr key={n}><th scope="row"><code>--px-t-{n}</code><span>{about}</span></th><td><code>{v}</code></td></tr>)}</tbody></table></div>
        <Code name="your.css" code={'.panel {\n  transition: transform var(--px-t-move);\n}'} /></section>
      <section id="states"><h2>What each state does</h2><dl className="states">{states.map(([n, t]) => <div key={n}><dt>{n}</dt><dd>{t}</dd></div>)}</dl></section>
      <section id="rules"><h2>Rules</h2><ul><li>Movement answers a person or shows that work is happening. Nothing loops on an idle page. The previews in these docs are the exception: they play so you can see each part at work, with a pause button beside every one.</li><li>Leaving is quicker than arriving.</li><li>Move things, do not fade them.</li><li>Never make someone wait for an animation before they can act.</li></ul></section>
      <section id="reduced"><h2>Reduced motion</h2><p>If someone has asked their device for less motion, things simply arrive, leave and change. Nothing is lost, because every state also has its own look.</p></section>
    </Page>
  )
}
