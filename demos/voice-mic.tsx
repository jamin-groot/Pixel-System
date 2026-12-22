'use client'
import { Button, Icon, useMicrophone, Voice } from '@/components/pixel'

export default function Demo() {
  const mic = useMicrophone()
  const live = mic.state === 'live'
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24, width: '100%', maxWidth: 360 }}>
      <Voice level={mic.level} gain={1.5} height={72} />
      <Button size="sm" tone={live ? 'red' : 'cobalt'} busy={mic.state === 'asking'} icon={<Icon name={live ? 'stop' : 'microphone'} />} onClick={live ? mic.stop : mic.start}>{live ? 'Stop' : 'Use my microphone'}</Button>
      <p role="status" style={{ margin: 0, minHeight: 21, color: 'var(--px-muted)', font: '400 14px/1.5 var(--px-font-text)', textAlign: 'center' }}>{{ off: 'Nothing is recorded or sent.', asking: 'Your browser will ask first.', live: 'Say something.', refused: 'The browser did not allow it.' }[mic.state]}</p>
    </div>
  )
}
