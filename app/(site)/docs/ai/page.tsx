import { Code } from '@/components/site/demo'
import { Page } from '@/components/site/page'

export const metadata = { title: 'For AI agents' }
export default function Ai() {
  return (
    <Page slug="ai" title="For AI agents" summary="Plain-text docs, so an assistant uses the real components instead of guessing." toc={[['files', 'Plain-text files'], ['prompt', 'A prompt that works']]}>
      <section id="files"><h2>Plain-text files</h2><ul><li><a href="/llms.txt">/llms.txt</a> lists every component with one line each.</li><li><a href="/md/button.md">/md/button.md</a> is one component page as Markdown. The others follow the same pattern.</li></ul></section>
      <section id="prompt"><h2>A prompt that works</h2><Code name="prompt" code={'Add a volume setting to this page using Pixel-System.\nRead llms.txt first, then the Markdown page for Slider.\nCopy the files it lists into components/pixel/ without changing them,\nand customise only through props and --px tokens.'} /></section>
    </Page>
  )
}
