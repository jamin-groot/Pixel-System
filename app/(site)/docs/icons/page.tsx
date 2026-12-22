import { icons } from '@/components/pixel'
import { Code, Demo } from '@/components/site/demo'
import { IconBrowser } from '@/components/site/icon-browser'
import { Page } from '@/components/site/page'
import States from '@/demos/icon-states'
import { demoSource } from '@/lib/source'

export const metadata = { title: 'Icons' }
export default function Icons() {
  return (
    <Page slug="icons" title="Icons" summary={`${Object.keys(icons).length} icons on a 9 by 9 grid, with an inactive and an active state.`} toc={[['states', 'Inactive and active'], ['all', 'All icons'], ['use', 'Using one'], ['draw', 'Drawing one'], ['logos', 'Logos']]}>
      <section id="states"><h2>Inactive and active</h2><p>Inactive icons are outlines. Active ones are filled, with their details cut out. Press these to switch them.</p><Demo name="icon-states" code={demoSource('icon-states')}><States /></Demo>
        <ul><li>Use active for the current place, or a choice that is on. Leave everything else inactive.</li><li>The app shell does this for you, in the sidebar and in the bottom bar.</li><li>Arrows, plus, close and other open lines look the same in both states. Show those with colour or position.</li></ul></section>
      <section id="all"><h2>All icons</h2><p>Press one to copy its code.</p><IconBrowser /></section>
      <section id="use"><h2>Using one</h2><p>Icons take the colour of the text around them. Scale in whole numbers only: 2 gives 18 px, for buttons and navigation. Add a <code>label</code> only when there are no words beside it.</p><Code name="app.tsx" code={"import { Icon } from '@/components/pixel'\n\n<Icon name=\"bell\" />\n<Icon name=\"bell\" active />\n<Icon name=\"warning\" label=\"Needs attention\" />"} /></section>
      <section id="draw"><h2>Drawing one</h2><p>Add nine rows to <code>icons.ts</code>, with a slash between them. Draw the inactive version only. Close the outline and leave a pixel of space around the details, and the active version is worked out for you.</p><Code name="icons.ts" code={'mail:\n  ' + icons.mail.split('/').map((r, i, a) => `'${r}${i < a.length - 1 ? '/' : ''}'`).join(' +\n  ') + ','} /></section>
      <section id="logos"><h2>Logos</h2><p>Logos belong to other people, so use the original shapes. Never redraw one in pixels.</p></section>
    </Page>
  )
}
