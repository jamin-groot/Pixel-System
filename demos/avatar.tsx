'use client'
import { useState } from 'react'
import { Avatar, Input } from '@/components/pixel'

export default function Demo() {
  const [name, setName] = useState('Ada Moss')
  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24 }}>
      <Avatar name={name} scale={16} />
      <Input label="Type a name" value={name} onChange={(e) => setName(e.target.value)} />
    </div>
  )
}
