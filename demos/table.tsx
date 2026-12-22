'use client'
import { Badge, Card, Table } from '@/components/pixel'

const orders = [
  { id: '1048', who: 'Ines Vale', status: 'Cooking', total: 24.5 },
  { id: '1047', who: 'Tom Hale', status: 'Waiting', total: 11 },
  { id: '1046', who: 'Mina Roy', status: 'Delivered', total: 38.2 },
  { id: '1045', who: 'Owen Birch', status: 'Delivered', total: 19.75 },
  { id: '1044', who: 'Sara Lind', status: 'Cancelled', total: 8.5 },
  { id: '1043', who: 'Joe Marsh', status: 'Delivered', total: 27 },
]
const tone = { Cooking: 'info', Waiting: 'warning', Delivered: 'good', Cancelled: 'danger' } as const

export default function Demo() {
  return (
    <div style={{ width: '100%' }}>
      <Card title="Latest orders" flush>
        <Table label="Latest orders" rows={orders} rowKey={(o) => o.id} pageSize={4} columns={[
          { key: 'id', label: 'Order', sort: (o) => o.id },
          { key: 'who', label: 'Customer', sort: (o) => o.who },
          { key: 'status', label: 'Status', cell: (o) => <Badge tone={tone[o.status as keyof typeof tone]}>{o.status}</Badge> },
          { key: 'total', label: 'Total', numeric: true, sort: (o) => o.total, cell: (o) => `£${o.total.toFixed(2)}` },
        ]} />
      </Card>
    </div>
  )
}
