import Link from 'next/link'
import { Code } from '@/components/site/demo'
import { Page } from '@/components/site/page'

export const metadata = { title: 'Touch and phones' }
export default function Touch() {
  return (
    <Page slug="touch" title="Touch and phones" summary="The same components, arranged for thumbs. You do not need a second set." toc={[['sizes', 'Sizes for fingers'], ['moves', 'What changes on a phone'], ['gestures', 'Gestures'], ['edges', 'Notches and home bars'], ['check', 'Before you ship']]}>
      <section id="sizes"><h2>Sizes for fingers</h2><p>On a touch screen, controls are at least 44 px tall. Fields, menus, icon buttons and sidebar links grow. Small keys keep their drawing and gain an unseen edge, so a dense table stays dense.</p><p>This follows the pointer, not the screen width. A small window on a laptop keeps its compact controls.</p></section>
      <section id="moves"><h2>What changes on a phone</h2><ul><li><b><Link href="/docs/app-shell">App shell</Link>.</b> The first group of places moves to a bar at the bottom, if it has two to five of them. The full menu is still behind the button.</li><li><b><Link href="/docs/dialog">Dialog</Link>.</b> It comes up from the bottom at full width. Its buttons stack, with the main one on top. A long body scrolls between the title and the buttons.</li><li><b><Link href="/docs/menu">Menu</Link>.</b> It becomes a sheet too, with its label as the title.</li><li><b><Link href="/docs/toast">Toast</Link>.</b> It sits above the bottom bar.</li><li><b><Link href="/docs/table">Table</Link>.</b> It scrolls sideways inside its card, and the page does not.</li></ul></section>
      <section id="gestures"><h2>Gestures</h2><ul><li>Swipe a toast sideways to throw it away. The close button does the same.</li><li>Slide a finger along a chart to read each point. Moving up or down still scrolls the page.</li><li>Every gesture has a button or key that does the same thing.</li><li>Hover effects never stick after a tap. Touch gets its own pressed look.</li></ul></section>
      <section id="edges"><h2>Notches and home bars</h2><p>The app shell, dialogs, menus and toasts keep clear of them. For that to work, let your page reach the edges of the screen. In Next.js:</p><Code name="layout.tsx" code={"export const viewport = { viewportFit: 'cover' }"} /></section>
      <section id="check"><h2>Before you ship</h2><ul><li>Open the screen at 375 px wide. Only tables and charts should scroll sideways.</li><li>Use it with one thumb. Can you reach the main action?</li><li>Open each form with the keyboard up.</li><li>Give a table the two or three columns that matter first, on the left.</li></ul></section>
    </Page>
  )
}
