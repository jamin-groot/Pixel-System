'use client'
import { useState } from 'react'
import { Input } from '@/components/pixel'

export default function Demo() {
  const [email, setEmail] = useState('ada@')
  return (
    <div style={{ display: 'grid', gap: 20, width: '100%', maxWidth: 300 }}>
      <Input label="Search orders" hideLabel icon="search" type="search" placeholder="Search orders" />
      <Input label="Name" hint="As it should appear on receipts." />
      <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={/@.+\./.test(email) ? undefined : 'Add the part after the @, like burgerbay.com.'} />
    </div>
  )
}
