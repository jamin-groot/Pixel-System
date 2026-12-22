import Link from 'next/link'
import { Code } from '@/components/site/demo'
import { Install } from '@/components/site/install'
import { Frameworks } from '@/components/site/marks'
import { Page } from '@/components/site/page'
import { site } from '@/lib/docs'

export const metadata = { title: 'Installation' }
export default function Installation() {
  return (
    <Page slug="installation" title="Installation" summary={site.onNpm ? 'Add components with one command, or copy the folder. Either way the code is yours.' : 'Copy the folder into your project, and the code is yours. One command for it is coming soon.'} toc={[['requirements', 'Requirements'], ['frameworks', 'Frameworks'], ['cli', 'With one command'], ['update', 'Updating'], ['setup', 'Installation'], ['hand', 'By hand'], ['dark', 'Dark mode'], ['next', 'Next.js'], ['licence', 'Licence']]}>
      <section id="requirements"><h2>Requirements</h2><ul><li>React 19, in Next.js, Vite or anything else that runs React. TypeScript is optional.</li><li>An <code>@/</code> import alias that points at your source folder, or change the import paths to suit.</li><li>Tailwind is not needed. The styles are one plain CSS file.</li></ul></section>
      <section id="frameworks"><h2>Frameworks</h2><p>The components are written for React today. The look lives in plain CSS and the sprites are plain text, so both can move to other frameworks unchanged.</p><div className="fw-wrap"><Frameworks boxed /></div></section>
      <section id="cli"><h2>With one command</h2><p>{site.onNpm ? 'Run' : 'Soon you can run'} this in your project&rsquo;s folder. It copies every component into <code>components/pixel/</code>, or <code>src/components/pixel/</code> if that is where your <code>@/</code> alias points.</p><Install name="--all" />
        <p>To add just a few, name them: <code>npx pixel-system add button dialog</code>. The files they need come along.</p></section>
      <section id="update"><h2>Updating</h2>{!site.onNpm && <p>This comes with the install command, so it is coming soon too.</p>}<p>This brings everything you added up to date. Files you have changed yourself are kept, and the command tells you which.</p>
        <Code name="Terminal" code={'npx pixel-system@latest update'} />
        <ul><li><code>--dry-run</code> shows what would happen and writes nothing.</li><li><code>--overwrite</code> also replaces files you have changed. Commit your work first.</li><li><code>--dir</code> puts the files in another folder.</li><li><code>--js</code> and <code>--ts</code> choose the language, if the command guesses wrong.</li></ul>
        <p>It keeps a small <code>.pixel-system.json</code> beside the components to know what changed. Commit it with them.</p></section>
      <section id="setup"><h2>Installation</h2><p>Two things to set up once. First, import the stylesheet near the root of your app.</p>
        <Code name="layout.tsx" code={"import '@/components/pixel/pixel.css'"} />
        <p>Then load two fonts: Pixelify Sans for keys, and Geist for everything else. To use your own, change these tokens after the import.</p>
        <Code name="your.css" code={':root {\n  --px-font-press: "Pixelify Sans", monospace;\n  --px-font-text: "Geist", sans-serif;\n}'} />
        <p>If you added everything, import from <code>@/components/pixel</code>. If you added one component, import from its own file, such as <code>@/components/pixel/button</code>.</p></section>
      <section id="hand"><h2>By hand</h2><p>Copy <code>components/pixel/</code> (TypeScript) from <a href={site.repo}>the repository</a> into your project. Nothing else is needed. {site.onNpm ? 'For JavaScript, use the command above.' : 'JavaScript files come with the install command.'}</p>
        <Code name="app.tsx" code={"import { Button } from '@/components/pixel'\n\nexport function Start() {\n  return <Button tone=\"leaf\">Start</Button>\n}"} /></section>
      <section id="dark"><h2>Dark mode</h2><p>Set <code>data-theme=&quot;dark&quot;</code> on any element, and everything inside follows. Outlines turn light, so sprites stand out like stickers.</p></section>
      <section id="next"><h2>Next.js</h2><p>Components that need the browser already start with <code>&quot;use client&quot;</code>, so you can import them from server components. Two of them, <Link href="/docs/table">Table</Link> and the charts, take functions as props. Use those from a file that has <code>&quot;use client&quot;</code> at the top.</p></section>
      <section id="licence"><h2>Licence</h2><p>MIT. Use the components in anything, including paid work, and keep the <a href={`${site.repo}/blob/main/LICENSE`}>copyright notice</a>.</p></section>
    </Page>
  )
}
