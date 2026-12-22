import { Badge } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
      <Badge>Draft</Badge><Badge tone="warning">Waiting</Badge><Badge tone="info">Cooking</Badge><Badge tone="good">Delivered</Badge><Badge tone="danger">Cancelled</Badge>
    </div>
  )
}
