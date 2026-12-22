import { Sprite, sprites, type SpriteName } from '@/components/pixel'
import { Code, Demo } from '@/components/site/demo'
import { Page } from '@/components/site/page'
import { demoSource } from '@/lib/source'

export const metadata = { title: 'Sprites' }
export default function Sprites() {
  return (
    <Page slug="sprites" title="Sprites" summary="Small colour drawings stored as text. Each letter is a pixel." toc={[['all', 'Sprites'], ['move', 'How they move'], ['use', 'Using one'], ['draw', 'Drawing one']]}>
      <section id="all"><h2>Sprites</h2><ul className="sprite-grid">{(Object.keys(sprites) as SpriteName[]).map((n) => <li key={n}><Sprite name={n} scale={5} /><code>{n}</code></li>)}</ul></section>
      <section id="move"><h2>How they move</h2><p>Point at a sprite, or at the button it sits in, and it does something of its own. The duck waddles, the burger squashes, the ghost floats and plants sway. When its button becomes the chosen one, it bounces.</p><Demo name="sprite-states" code={demoSource('sprite-states')} />
        <ul><li>Mark the chosen button with <code>aria-pressed</code> or <code>aria-selected</code>. The bounce follows from that.</li><li>Use <code>move</code> to pick another movement, or <code>move=&#123;false&#125;</code> to keep one still.</li></ul></section>
      <section id="use"><h2>Using one</h2><p>Scale in whole numbers only. Add a <code>label</code> when the sprite means something, and leave it out when it is decoration.</p><Code name="app.tsx" code={"import { Sprite } from '@/components/pixel'\n\n<Sprite name=\"heart\" scale={4} label=\"Favourite\" />\n<Sprite name=\"duck\" playing />"} /></section>
      <section id="draw"><h2>Drawing one</h2><p>Type rows of letters into <code>sprites.ts</code>, where a dot is empty. Leave the outline out: Sprite adds it, so every object has the same line weight and turns light in dark mode. Light falls from the top left. Two frames are enough for a walk.</p><Code name="sprites.ts" code={"heart: { frames: [[\n  " + sprites.heart.frames[0].map((r) => `'${r}',`).join('\n  ') + '\n]] },'} /></section>
    </Page>
  )
}
