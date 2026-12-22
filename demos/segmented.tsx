'use client'
import { useState } from 'react'
import { Segmented } from '@/components/pixel'

export default function Demo() {
  const [period, setPeriod] = useState('30')
  return <Segmented label="Period" value={period} onValueChange={setPeriod} options={[{ value: '7', label: '7 days' }, { value: '30', label: '30 days' }, { value: '90', label: '90 days' }]} />
}
