'use client'
import { useState } from 'react'
import { DateRange, type Range } from '@/components/pixel'

export default function Demo() {
  const [period, setPeriod] = useState<Range | null>({ from: '2026-12-01', to: '2026-12-14' })
  return (
    <div style={{ width: '100%', maxWidth: 280 }}>
      <DateRange label="Period" value={period} onValueChange={setPeriod} />
    </div>
  )
}
