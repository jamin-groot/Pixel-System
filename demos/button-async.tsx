'use client'
import { useState } from 'react'
import { Button, Sprite } from '@/components/pixel'

export default function Demo() {
  const [state, setState] = useState<'idle' | 'busy' | 'done'>('idle')

  function save() {
    setState('busy')
    setTimeout(() => setState('done'), 1800)
  }

  return (
    <Button tone={state === 'done' ? 'leaf' : 'cobalt'} busy={state === 'busy'}
      icon={state === 'done' && <Sprite name="spark" scale={2} />}
      onClick={() => (state === 'done' ? setState('idle') : save())}>
      {{ idle: 'Save game', busy: 'Saving', done: 'Saved. Go again?' }[state]}
    </Button>
  )
}
