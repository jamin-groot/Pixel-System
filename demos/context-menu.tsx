'use client'
import { useState } from 'react'
import { Card, ContextMenu, Icon } from '@/components/pixel'

export default function Demo() {
  const [last, setLast] = useState('Right click it, or press and hold.')
  return (
    <div style={{ width: '100%', maxWidth: 320, minHeight: 250 }}>
      <ContextMenu label="Order 128" items={[
        { label: 'Open', icon: 'receipt', onSelect: () => setLast('Opened.') },
        { label: 'Copy number', icon: 'copy', onSelect: () => setLast('Copied.') },
        { label: 'Send again', icon: 'send', onSelect: () => setLast('Sent again.') },
        { label: 'Cancel order', icon: 'trash', danger: true, onSelect: () => setLast('Cancelled.') },
      ]}>
        <Card title="Order 128" note="Two doubles, one shake" action={<Icon name="bag" />}><p role="status" style={{ margin: 0 }}>{last}</p></Card>
      </ContextMenu>
    </div>
  )
}
