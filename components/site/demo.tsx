'use client'
import { useState } from 'react'
import { Copy } from './copy'
import { PlayButton, Stage } from './stage'

export function Demo({ name, code, tall, wide }: { name: string; code: string; tall?: boolean; wide?: boolean }) {
  const [view, setView] = useState<'Preview' | 'Code'>('Preview')
  return (
    <div className="demo step">
      <div className="demo-bar">
        <div role="group" aria-label="Show">{(['Preview', 'Code'] as const).map((v) => <button key={v} type="button" aria-pressed={v === view} onClick={() => setView(v)}>{v}</button>)}</div>
        <code>{name}.tsx</code>{view === 'Preview' && <PlayButton name={name.replaceAll('-', ' ')} />}<Copy text={code} bare />
      </div>
      <div hidden={view !== 'Preview'}><Stage name={name} title={name.replaceAll('-', ' ')} tall={tall} wide={wide} /></div>
      <pre hidden={view !== 'Code'} tabIndex={0}><code>{code}</code></pre>
    </div>
  )
}
export function Code({ name, code }: { name: string; code: string }) {
  return <div className="demo step code"><div className="demo-bar"><code>{name}</code><Copy text={code} bare /></div><pre tabIndex={0}><code>{code}</code></pre></div>
}
