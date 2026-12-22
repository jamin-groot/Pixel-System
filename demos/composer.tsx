'use client'
import { useEffect, useState } from 'react'
import { Composer, Icon } from '@/components/pixel'

// Stands in for a microphone. See Voice for a real one.
const pretend = () => .35 + .35 * Math.sin(performance.now() / 170) * Math.sin(performance.now() / 610)

export default function Demo() {
  const [busy, setBusy] = useState(false)
  const [listening, setListening] = useState(false)
  const [sent, setSent] = useState('')

  useEffect(() => {
    if (!busy) return
    const t = setTimeout(() => setBusy(false), 5200)
    return () => clearTimeout(t)
  }, [busy])

  return (
    <div style={{ display: 'grid', gap: 16, width: '100%' }}>
      <Composer busy={busy} onStop={() => setBusy(false)} onSend={(text) => { setSent(text); setBusy(true) }} listening={listening} onListen={setListening} level={pretend}>
        <button type="button" className="px-icon-btn" aria-label="Attach a file"><Icon name="attach" /></button>
      </Composer>
      <p style={{ margin: 0, minHeight: 21, color: 'var(--px-muted)', font: '400 14px/1.5 var(--px-font-text)', textAlign: 'center' }}>{busy ? `Answering: ${sent}` : 'Enter sends it. Shift and Enter starts a new line.'}</p>
    </div>
  )
}
