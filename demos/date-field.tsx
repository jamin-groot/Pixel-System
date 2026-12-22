'use client'
import { useState } from 'react'
import { DateField } from '@/components/pixel'

export default function Demo() {
  const [day, setDay] = useState('2026-12-24')
  return (
    <div style={{ width: '100%', maxWidth: 260 }}>
      <DateField label="Delivery day" value={day} onValueChange={setDay} min="2026-12-07" max="2027-02-28" hint="From 7 December to the end of February." />
    </div>
  )
}
