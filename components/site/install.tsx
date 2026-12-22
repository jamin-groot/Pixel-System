'use client'
import { useState } from 'react'
import { site } from '@/lib/docs'
import { Copy } from './copy'

const runners = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bunx' }
type Runner = keyof typeof runners

export function Install({ name }: { name: string }) {
  const [by, setBy] = useState<Runner>('npm')
  const [js, setJs] = useState(false)
  const line = `${runners[by]} shadcn@latest add ${site.registry}/${js ? 'js/' : ''}${name}.json`
  return (
    <>
      <div className="demo step code">
        <div className="demo-bar"><div role="group" aria-label="Package manager">{(Object.keys(runners) as Runner[]).map((r) => <button key={r} type="button" aria-pressed={r === by} onClick={() => setBy(r)}>{r}</button>)}</div><div role="group" aria-label="Language" style={{ marginLeft: 'auto' }}>{[false, true].map((x) => <button key={String(x)} type="button" aria-pressed={x === js} aria-label={x ? 'JS, JavaScript' : 'TS, TypeScript'} onClick={() => setJs(x)}>{x ? 'JS' : 'TS'}</button>)}</div><Copy text={line} bare /></div>
        <div className="cmd-line" tabIndex={0} role="region" aria-label="Install command"><span aria-hidden>$</span><code>{line}</code></div>
      </div>
      <p className="under-cmd">No dependencies are added.</p>
    </>
  )
}
