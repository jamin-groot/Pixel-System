import { Badge } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
      <Badge>Draft</Badge><Badge tone="gold">Waiting</Badge><Badge tone="cobalt">Cooking</Badge><Badge tone="leaf">Delivered</Badge><Badge tone="red">Cancelled</Badge>
    </div>
  )
}
