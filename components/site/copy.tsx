'use client'
import { useState } from 'react'
import { Icon } from '@/components/pixel'

export function Copy({ text, children, bare }: { text: string; children?: string; bare?: boolean }) {
  const [said, setSaid] = useState('')
  async function copy() {
    try { await navigator.clipboard.writeText(text); setSaid('Copied') } catch { setSaid('Copy blocked') }
    setTimeout(() => setSaid(''), 1600)
  }
  return (
    <button type="button" className={bare ? 'px-icon-btn' : 'chip step'} onClick={copy} aria-label={bare ? 'Copy code' : undefined}>
      <Icon name={said === 'Copied' ? 'check' : said ? 'close' : 'copy'} scale={bare ? 2 : 1} />{bare ? <span className="px-hidden" aria-live="polite">{said}</span> : <span aria-live="polite">{said || children}</span>}
    </button>
  )
}
