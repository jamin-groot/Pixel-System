import { Code } from '@/components/site/demo'
import { Page } from '@/components/site/page'

export const metadata = { title: 'Installation' }
export default function Installation() {
  return (
    <Page slug="installation" title="Installation" summary="No package to install. Copy the folder, and the code is yours." toc={[['requirements', 'Requirements'], ['copy', 'Copy the folder'], ['fonts', 'Fonts'], ['dark', 'Dark mode']]}>
      <section id="requirements"><h2>Requirements</h2><ul><li>React 19 with TypeScript.</li><li>An <code>@/</code> import alias, or change the import paths to suit.</li><li>Nothing else. There are no other dependencies.</li></ul></section>
      <section id="copy"><h2>Copy the folder</h2><p>Copy <code>components/pixel/</code> from the repository into your project, then import the stylesheet once near the root.</p>
        <Code name="layout.tsx" code={"import '@/components/pixel/pixel.css'"} /><Code name="app.tsx" code={"import { Button } from '@/components/pixel'\n\nexport function Start() {\n  return <Button tone=\"leaf\">Start</Button>\n}"} />
        <p>If you only want one component, its page lists the exact files it needs.</p></section>
      <section id="fonts"><h2>Fonts</h2><p>Load Pixelify Sans (for keys) and Geist (for everything else) however you load fonts. To use others, change two tokens.</p><Code name="your.css" code={':root {\n  --px-font-press: "Pixelify Sans", monospace;\n  --px-font-text: "Geist", sans-serif;\n}'} /></section>
      <section id="dark"><h2>Dark mode</h2><p>Set <code>data-theme=&quot;dark&quot;</code> on any element, and everything inside follows. Outlines turn light, so sprites stand out like stickers.</p></section>
    </Page>
  )
}
