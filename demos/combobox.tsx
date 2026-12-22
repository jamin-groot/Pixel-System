'use client'
import { useState } from 'react'
import { Combobox } from '@/components/pixel'

const names = ['Ada Moss', 'Amy Stone', 'Ben Okoro', 'Cleo Park', 'Kofi Mensah', 'Luis Prado', 'Mina Roy', 'Nora Quinn', 'Raj Patel', 'Sara Lind', 'Zoë Hart']
const customers = names.map((label, i) => ({ value: `c${i}`, label, note: `${(i * 7) % 12 + 2} orders` }))

export default function Demo() {
  const [who, setWho] = useState('')
  return (
    <div style={{ width: '100%', maxWidth: 300 }}>
      <Combobox label="Customer" placeholder="Type a name" hint="Accents do not matter: zoe finds Zoë." options={customers} value={who} onValueChange={setWho} />
    </div>
  )
}
