import { Card, Stat } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 300 }}>
      <Card><Stat label="Revenue" value="£12,480" change={8.2} versus="on last week" trend={[4, 5, 4, 6, 5, 7, 6, 9, 8, 10]} /></Card>
      <Card><Stat label="Refunds" value="14" change={-22.5} versus="on last week" good="down" trend={[9, 8, 9, 7, 7, 5, 6, 4]} /></Card>
    </div>
  )
}
