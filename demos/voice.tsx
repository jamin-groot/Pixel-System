'use client'
import { useRef, useState } from 'react'
import { Button, Icon, Voice } from '@/components/pixel'

export default function Demo() {
  const [on, setOn] = useState(false)
  const talking = useRef(false)
  // Pretends to talk, in words with gaps between them.
  function level() {
    const t = performance.now()
    return talking.current && Math.sin(t / 900) > -.55 ? .5 + .45 * Math.sin(t / 95) * Math.sin(t / 310) : 0
  }
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24, width: '100%', maxWidth: 360 }}>
      <Voice level={level} height={72} label={on ? 'Hearing a voice' : 'Quiet'} />
      <Button size="sm" tone={on ? 'red' : 'cobalt'} icon={<Icon name={on ? 'stop' : 'microphone'} />} onClick={() => { talking.current = !on; setOn(!on) }}>{on ? 'Stop' : 'Pretend to talk'}</Button>
    </div>
  )
}
