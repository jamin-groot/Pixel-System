'use client'
import { useState } from 'react'
import { Button, Icon } from '@/components/pixel'

export function Copy({ text, children, bare }: { text: string; children?: string; bare?: boolean }) {
  const [said, setSaid] = useState('')
  async function copy() {
    try { await navigator.clipboard.writeText(text); setSaid('Copied') } catch { setSaid('Copy blocked') }
    setTimeout(() => setSaid(''), 1600)
  }
  const mark = <Icon name={said === 'Copied' ? 'check' : said ? 'close' : 'copy'} scale={bare ? 2 : 1} />
  if (bare) return <button type="button" className="px-icon-btn" onClick={copy} aria-label="Copy code">{mark}<span className="px-hidden" aria-live="polite">{said}</span></button>
  return <Button tone="paper" size="xs" icon={mark} onClick={copy}><span aria-live="polite">{said || children}</span></Button>
}
