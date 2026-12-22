'use client'
import { useState } from 'react'
import { Button, Dialog, Segmented } from '@/components/pixel'

export default function Demo() {
  const [state, setState] = useState<'ready' | 'busy' | 'done' | 'failed'>('ready')
  const [ends, setEnds] = useState<'done' | 'failed'>('done')
  const [open, setOpen] = useState(false)

  function send() {
    setState('busy')
    setTimeout(() => setState(ends), 1200)
  }

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24 }}>
      <Segmented label="How it ends" value={ends} onValueChange={(v) => { setEnds(v); setState('ready') }}
        options={[{ value: 'done', label: 'Goes well' }, { value: 'failed', label: 'Goes badly' }]} />
      <Button busy={state === 'busy'} result={state === 'done' || state === 'failed' ? state : undefined} onClick={send}>
        {{ ready: 'Send order', busy: 'Sending', done: 'Sent', failed: 'Try again' }[state]}
      </Button>
      <Button tone="paper" size="sm" onClick={() => setOpen(true)}>Open a dialog</Button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Hello" actions={<Button size="sm" onClick={() => setOpen(false)}>Close it</Button>}>
        <p>It arrives in six frames and leaves in three.</p>
      </Dialog>
    </div>
  )
}
