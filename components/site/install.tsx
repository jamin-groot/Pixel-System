'use client'
import { useState } from 'react'
import { Segmented } from '@/components/pixel'
import { Copy } from './copy'

const runners = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bunx' }
type Runner = keyof typeof runners

export function Install({ name }: { name: string }) {
  const [by, setBy] = useState<Runner>('npm')
  const line = `${runners[by]} pixel-system add ${name}`
  return (
    <>
      <div className="demo step code">
        <div className="demo-bar"><Segmented label="Package manager" value={by} onValueChange={setBy} options={(Object.keys(runners) as Runner[]).map((r) => ({ value: r, label: r }))} /><Copy text={line} bare /></div>
        <div className="cmd-line" tabIndex={0} role="region" aria-label="Install command"><span aria-hidden>$</span><code>{line}</code></div>
      </div>
      <p className="under-cmd">TypeScript or JavaScript, to match your project. No dependencies are added.</p>
    </>
  )
}
