'use client'
import { useEffect, useState } from 'react'
import { Bot, Card, Message, Thinking } from '@/components/pixel'

const answer = 'Friday was your best night: 128 orders, 12% more than the week before. Most of them came between seven and nine.'

export default function Demo() {
  const [at, setAt] = useState(-12) // how much has been written; below zero it is thinking
  useEffect(() => {
    if (at >= answer.length) return
    const t = setTimeout(() => setAt(at < 0 ? at + 1 : answer.indexOf(' ', at + 1) < 0 ? answer.length : answer.indexOf(' ', at + 1) + 1), 110)
    return () => clearTimeout(t)
  }, [at])
  const writing = at >= 0 && at < answer.length
  return (
    <div style={{ width: '100%' }}><Card><div style={{ display: 'grid', gap: 20, minHeight: 170, alignContent: 'start' }}>
      <Message from="me" name="You">Which night was busiest?</Message>
      <Message from="them" name="Pip" avatar={<Bot name="cat" scale={2} state={at < 0 ? 'working' : writing ? 'idle' : 'happy'} />} streaming={writing}>
        {at < 0 ? <Thinking size="sm" state="searching" label="Looking through the orders" /> : answer.slice(0, at)}
      </Message>
    </div></Card></div>
  )
}
