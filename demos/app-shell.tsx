'use client'
import { useState, type CSSProperties } from 'react'
import { AppShell, Avatar, Button, Card, Icon, Sprite, Stat, type IconName } from '@/components/pixel'

const places: [string, IconName][] = [['Overview', 'home'], ['Orders', 'box'], ['Customers', 'users'], ['Settings', 'settings']]

export default function Demo() {
  const [at, setAt] = useState('Overview')
  return (
    <div style={{ width: '100%', '--px-shell-height': '360px' } as CSSProperties}>
      <AppShell brand={<><Sprite name="burger" scale={2} />Burger Bay</>} title={at}
        nav={[{ items: places.map(([label, icon]) => ({ label, icon, current: label === at, count: label === 'Orders' ? 4 : undefined, onSelect: () => setAt(label) })) }]}
        actions={<Button size="xs" icon={<Icon name="plus" scale={1} />}>New order</Button>}
        footer={<div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Avatar name="Ada Moss" />Ada Moss</div>}>
        <Card><Stat label={`${at} today`} value="128" change={6.4} versus="on yesterday" trend={[3, 5, 4, 6, 5, 8, 7, 9]} /></Card>
      </AppShell>
    </div>
  )
}
