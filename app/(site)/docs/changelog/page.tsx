import { Page } from '@/components/site/page'

export const metadata = { title: 'Changelog' }
export default function Changelog() {
  return (
    <Page slug="changelog" title="Changelog" summary="What changed, newest first." toc={[['v02', '0.2'], ['v01', '0.1']]}>
      <section id="v02"><h2>0.2</h2><ul><li><b>Ready for apps.</b> Added App shell, Card, Stat, Line chart, Bar chart, Table, Badge, Avatar, Menu, Segmented, Input, Select, Dialog, Alert and Empty.</li><li><b>Icons.</b> A set of one-colour icons on a 9 by 9 grid.</li><li><b>Button.</b> A smaller <code>xs</code> size for toolbars, and square icon-only buttons.</li><li><b>Type and colour.</b> Geist replaces Albert Sans, and the paper colours are now neutral. The serif is gone.</li><li><b>One-line install.</b> Every component has a command for the shadcn command-line tool, or one command adds them all.</li><li><b>Guide.</b> <a href="/docs/building">Building a screen</a>, in four steps.</li><li><b>Example app.</b> A working dashboard at <a href="/example">/example</a>.</li></ul></section>
      <section id="v01"><h2>0.1</h2><ul><li>Button, Checkbox, Switch, Slider, Progress, Hearts, Tabs and Toast, with the first sprites.</li></ul></section>
    </Page>
  )
}
