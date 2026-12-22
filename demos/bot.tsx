'use client'
import { useState } from 'react'
import { Bot, bots, Segmented, type BotProps } from '@/components/pixel'

const states = ['idle', 'working', 'happy', 'sleeping'].map((s) => ({ value: s, label: s[0].toUpperCase() + s.slice(1) }))

export default function Demo() {
  const [state, setState] = useState('idle')
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 32, width: '100%' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '24px 20px' }}>
        {bots.map((name) => <Bot key={name} name={name} state={state as BotProps['state']} scale={4} label={`${name}, ${state}`} />)}
      </div>
      <Segmented label="What they are doing" options={states} value={state} onValueChange={setState} />
    </div>
  )
}
