'use client'
import { Button, Icon, Sprite } from '@/components/pixel'

const row = { display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' } as const

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <div style={row}>
        <Button tone="cobalt">Cobalt</Button>
        <Button tone="leaf">Leaf</Button>
        <Button tone="gold">Gold</Button>
        <Button tone="red">Red</Button>
        <Button tone="paper">Paper</Button>
      </div>
      <div style={row}>
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
      <div style={row}>
        <Button tone="paper" icon={<Sprite name="heart" scale={2} />}>Add to favourites</Button>
        <Button size="sm" tone="paper" aria-label="Delete" icon={<Icon name="trash" />} />
        <Button busy>Saving</Button>
        <Button disabled>Sold out</Button>
      </div>
    </div>
  )
}
