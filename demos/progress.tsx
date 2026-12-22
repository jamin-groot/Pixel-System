'use client'
import { useState } from 'react'
import { Button, Progress } from '@/components/pixel'

export default function Demo() {
  const [value, setValue] = useState(60)
  return (
    <div style={{ display: 'grid', gap: 24, justifyItems: 'start', width: '100%' }}>
      <Progress label="Growing" value={value} />
      <Button size="sm" tone="paper" onClick={() => setValue(value >= 100 ? 0 : value + 20)}>{value >= 100 ? 'Plant another' : 'Water it'}</Button>
    </div>
  )
}
