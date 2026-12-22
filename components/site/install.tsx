'use client'
import { useState } from 'react'
import { Badge, Segmented } from '@/components/pixel'
import { site } from '@/lib/docs'
import { Copy } from './copy'

const runners = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bunx' }
type Runner = keyof typeof runners

export function Install({ name }: { name: string }) {
  const [by, setBy] = useState<Runner>('npm')
  const line = `${runners[by]} pixel-system add ${name}`
  return (
    <>
      <div className="demo step code">
        <div className="demo-bar"><Segmented label="Package manager" value={by} onValueChange={setBy} options={(Object.keys(runners) as Runner[]).map((r) => ({ value: r, label: r }))} />{site.onNpm ? <Copy text={line} bare /> : <Badge tone="warning">Coming soon</Badge>}</div>
        <div className="cmd-line" data-soon={!site.onNpm || undefined} tabIndex={0} role="region" aria-label={site.onNpm ? 'Install command' : 'Install command, coming soon'}><span aria-hidden>$</span><code>{line}</code></div>
      </div>
      <p className="under-cmd">{site.onNpm ? 'TypeScript or JavaScript, to match your project. No dependencies are added.' : <>This command does not work yet. For now, <a href="/docs/installation#hand">copy the files by hand</a>.</>}</p>
    </>
  )
}
