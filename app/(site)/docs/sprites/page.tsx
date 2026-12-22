import { Icon, icons, Sprite, sprites, type IconName, type SpriteName } from '@/components/pixel'
import { Code } from '@/components/site/demo'
import { Page } from '@/components/site/page'

export const metadata = { title: 'Sprites and icons' }
export default function Sprites() {
  return (
    <Page slug="sprites" title="Sprites and icons" summary="Small drawings stored as text. Each letter is a pixel." toc={[['all', 'Sprites'], ['icons', 'Icons'], ['use', 'Using one'], ['draw', 'Drawing one']]}>
      <section id="all"><h2>Sprites</h2><ul className="sprite-grid">{(Object.keys(sprites) as SpriteName[]).map((n) => <li key={n}><Sprite name={n} scale={5} /><code>{n}</code></li>)}</ul></section>
      <section id="icons"><h2>Icons</h2><p>One colour, on a 9 by 9 grid, for navigation, buttons and tables. They take the colour of the text around them. Scale 2 gives 18 px.</p><ul className="sprite-grid small">{(Object.keys(icons) as IconName[]).map((n) => <li key={n}><Icon name={n} scale={3} /><code>{n}</code></li>)}</ul></section>
      <section id="use"><h2>Using one</h2><p>Scale in whole numbers only. Add a <code>label</code> when the sprite means something, and leave it out when it is decoration.</p><Code name="app.tsx" code={"import { Sprite } from '@/components/pixel'\n\n<Sprite name=\"heart\" scale={4} label=\"Favourite\" />\n<Sprite name=\"duck\" playing />"} /></section>
      <section id="draw"><h2>Drawing one</h2><p>Type rows of letters into <code>sprites.ts</code>, where a dot is empty. Leave the outline out: Sprite adds it, so every object has the same line weight and turns light in dark mode. Light falls from the top left. Two frames are enough for a walk.</p><Code name="sprites.ts" code={"heart: { frames: [[\n  " + sprites.heart.frames[0].map((r) => `'${r}',`).join('\n  ') + '\n]] },'} /></section>
    </Page>
  )
}
