'use client'
import { useState } from 'react'
import { Beam, Button, Card, Segmented, type BeamProps } from '@/components/pixel'

const types = [{ value: 'travel', label: 'Travel' }, { value: 'breathe', label: 'Breathe' }, { value: 'line', label: 'Line' }]

export default function Demo() {
  const [type, setType] = useState('travel')
  const [on, setOn] = useState(true)
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24, width: '100%' }}>
      <div style={{ width: '100%', maxWidth: 360 }}>
        <Beam type={type as BeamProps['type']} active={on}><Card title="Baking the report" note="About a minute left"><Button size="sm" tone="paper" onClick={() => setOn(!on)}>{on ? 'Stop' : 'Start again'}</Button></Card></Beam>
      </div>
      <Segmented label="Kind of light" options={types} value={type} onValueChange={setType} />
    </div>
  )
}
