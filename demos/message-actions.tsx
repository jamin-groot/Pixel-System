'use client'
import { useEffect, useState } from 'react'
import { Bot, Card, Message, MessageActions } from '@/components/pixel'

const drafts = ['The new menu starts on Monday, with three burgers and a lighter bun.', 'From Monday: three new burgers, one lighter bun.', 'Monday brings a new menu. Three burgers, and a bun that weighs less.']

export default function Demo() {
  const [count, setCount] = useState(1)
  const [version, setVersion] = useState(0)
  const [writing, setWriting] = useState(false)
  const [speaking, setSpeaking] = useState(false)

  useEffect(() => {
    if (!writing) return
    const t = setTimeout(() => { setWriting(false); setCount(count + 1); setVersion(count) }, 1100)
    return () => clearTimeout(t)
  }, [writing, count])

  return (
    <div style={{ width: '100%', minHeight: 270 }}>
      <Card>
        <Message from="them" name="Pip" avatar={<Bot name="blob" scale={2} state={writing ? 'working' : 'idle'} />}
          actions={<MessageActions text={drafts[version]} versions={count} version={version} onVersionChange={setVersion} regenerating={writing}
            onRegenerate={count < drafts.length ? () => setWriting(true) : undefined} onVote={() => {}} speaking={speaking} onSpeak={setSpeaking} />}>
          {drafts[version]}
        </Message>
      </Card>
    </div>
  )
}
