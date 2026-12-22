'use client'
import { useEffect, useState } from 'react'
import { Button, Thinking } from '@/components/pixel'

export default function Demo() {
  const [done, setDone] = useState(false)
  const [round, setRound] = useState(0)
  useEffect(() => {
    if (done) return
    const t = setTimeout(() => setDone(true), 7000)
    return () => clearTimeout(t)
  }, [done])
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24 }}>
      <Thinking key={round} done={done} timer label={done ? 'Here is what I found' : ['Reading the question', 'Checking the menu', 'Writing it up']} />
      <Button size="sm" tone="paper" disabled={!done} onClick={() => { setDone(false); setRound(round + 1) }}>Ask again</Button>
    </div>
  )
}
