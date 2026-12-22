'use client'
import { useState } from 'react'
import { Bot, ColorField } from '@/components/pixel'

export default function Demo() {
  const [paint, setPaint] = useState('#4d8dff')
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24, width: '100%', maxWidth: 260 }}>
      <Bot name="robot" scale={6} paint={paint} label="A robot in your colour" />
      <div style={{ width: '100%' }}><ColorField label="Robot paint" value={paint} onValueChange={setPaint} /></div>
    </div>
  )
}
