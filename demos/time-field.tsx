'use client'
import { useState } from 'react'
import { TimeField } from '@/components/pixel'

export default function Demo() {
  const [time, setTime] = useState('11:30')
  return <div style={{ width: '100%', maxWidth: 260 }}><TimeField label="Kitchen opens" value={time} onValueChange={setTime} min="07:00" max="22:30" hint="Between 7:00 and 22:30." /></div>
}
