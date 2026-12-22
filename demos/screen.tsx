'use client'
import { useState, type CSSProperties } from 'react'
import { AppShell, Badge, Button, Card, Icon, Sprite, Stat, Table, Toast } from '@/components/pixel'

const start = [
  { id: '1048', who: 'Ines Vale', ready: false },
  { id: '1047', who: 'Tom Hale', ready: false },
  { id: '1046', who: 'Mina Roy', ready: true },
]

export default function Demo() {
  const [orders, setOrders] = useState(start)
  const [news, setNews] = useState('')
  const waiting = orders.filter((o) => !o.ready).length

  function finish(id: string) {
    setOrders(orders.map((o) => (o.id === id ? { ...o, ready: true } : o)))
    setNews(`Order ${id} is ready.`)
  }

  return (
    <div style={{ width: '100%', '--px-shell-height': '460px' } as CSSProperties}>
      <AppShell brand={<><Sprite name="burger" scale={2} />Kitchen</>} title="Orders"
        nav={[{ items: [{ label: 'Orders', icon: 'box', current: true, count: waiting }] }]}>
        <div style={{ display: 'grid', gap: 16 }}>
          <Card><Stat label="Still to cook" value={waiting} /></Card>
          <Card title="Tonight" flush>
            <Table label="Tonight's orders" rows={orders} rowKey={(o) => o.id} columns={[
              { key: 'who', label: 'Customer' },
              { key: 'ready', label: 'Status', cell: (o) => <Badge tone={o.ready ? 'good' : 'warning'}>{o.ready ? 'Ready' : 'Waiting'}</Badge> },
              { key: 'do', label: 'Action', hideLabel: true, numeric: true, cell: (o) => !o.ready && <Button size="xs" tone="paper" aria-label={`Order ${o.id} is ready`} icon={<Icon name="check" scale={1} />} onClick={() => finish(o.id)}>Ready</Button> },
            ]} />
          </Card>
        </div>
      </AppShell>
      <Toast open={!!news} onClose={() => setNews('')} sprite="burger">{news}</Toast>
    </div>
  )
}
