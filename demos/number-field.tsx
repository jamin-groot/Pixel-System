'use client'
import { useState } from 'react'
import { NumberField } from '@/components/pixel'

export default function Demo() {
  const [buns, setBuns] = useState<number | null>(12)
  const [cheese, setCheese] = useState<number | null>(2.5)
  return (
    <div style={{ display: 'grid', gap: 20, width: '100%', maxWidth: 280 }}>
      <NumberField label="Buns to order" value={buns} onValueChange={setBuns} min={0} max={500} hint="Hold a key to go faster." />
      <NumberField label="Cheese" value={cheese} onValueChange={setCheese} min={0} max={20} step={0.5} unit="kg" />
    </div>
  )
}
