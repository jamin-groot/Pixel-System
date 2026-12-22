'use client'
import { useState } from 'react'
import { Menu } from '@/components/pixel'

export default function Demo() {
  const [last, setLast] = useState('Nothing chosen yet')
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 16 }}>
      <Menu label="Order actions" items={[
        { label: 'Mark as sent', icon: 'check', onSelect: () => setLast('Marked as sent') },
        { label: 'Edit order', icon: 'edit', onSelect: () => setLast('Editing') },
        { label: 'Cancel order', icon: 'trash', danger: true, onSelect: () => setLast('Cancelled') },
      ]}>Order 1048</Menu>
      <span role="status">{last}</span>
    </div>
  )
}
