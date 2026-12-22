'use client'
import { useEffect, useState } from 'react'
import { Bot, Card, Composer, Message, MessageActions, Thinking, ToolCalls } from '@/components/pixel'

const answer = 'Friday was your best night, with 128 orders. Want me to plan the same shifts for this week?'

export default function Demo() {
  const [asked, setAsked] = useState('')
  const [at, setAt] = useState(0) // 1 thinks, 2 uses a tool, then the answer is written
  const written = Math.max(0, at - 2) * 6, busy = at > 0 && written < answer.length

  useEffect(() => {
    if (!busy) return
    const t = setTimeout(() => setAt(at + 1), at === 1 ? 1400 : at === 2 ? 1600 : 70)
    return () => clearTimeout(t)
  }, [at, busy])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
      <Card><div style={{ display: 'grid', alignContent: 'end', gap: 20, minHeight: 240 }}>
        {!asked && <Message from="them" name="Pip" avatar={<Bot name="cat" scale={2} />}>Hello. Ask me anything about the shop.</Message>}
        {asked && <Message from="me" name="You">{asked}</Message>}
        {at > 0 && <Message from="them" name="Pip" avatar={<Bot name="cat" scale={2} state={at < 3 ? 'working' : busy ? 'idle' : 'happy'} />} actions={!busy && <MessageActions text={answer} onVote={() => {}} />}>
          {at === 1 ? <Thinking size="sm" label="Thinking" /> : <>
            <ToolCalls calls={[{ id: 'orders', name: 'search_orders', icon: 'search', status: at === 2 ? 'running' : 'done', took: at === 2 ? undefined : 1600, summary: 'Last week', args: { days: 7 }, result: at === 2 ? undefined : { best: 'Friday', orders: 128 } }]} />
            {answer.slice(0, written)}</>}
        </Message>}
      </div></Card>
      <Composer busy={busy} onSend={(text) => { setAsked(text); setAt(1) }} onStop={() => setAt(999)} placeholder="Ask about the shop" />
    </div>
  )
}
