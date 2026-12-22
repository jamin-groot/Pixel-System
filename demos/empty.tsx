import { Button, Card, Empty } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ width: '100%', maxWidth: 360 }}>
      <Card><Empty title="No orders match" action={<Button size="xs" tone="paper">Clear filters</Button>}>Try another name or status.</Empty></Card>
    </div>
  )
}
