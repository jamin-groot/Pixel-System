'use client'
import { Decisions, type Decision } from '@/components/pixel'

const waiting: Decision[] = [
  { id: 'menu', title: 'Put the new menu live for everyone?', detail: 'Tried for two weeks. Orders went up by 8%.', yes: 'Put it live', no: 'Keep trying' },
  { id: 'lease', title: 'Renew the lease on the second oven?', detail: '$180 a month. It ends in 5 days.', yes: 'Renew', no: 'Let it end' },
  { id: 'old', title: 'Delete last year’s receipts?', detail: '4,210 files. This cannot be undone.', yes: 'Delete them', no: 'Keep them', risky: true },
]

export default function Demo() {
  return <div style={{ width: '100%', minHeight: 390 }}><Decisions decisions={waiting} onDecide={() => {}} /></div>
}
