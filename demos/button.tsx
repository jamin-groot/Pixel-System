'use client'
import { useState } from 'react'
import { Button, Sprite } from '@/components/pixel'

export default function Demo() {
  const [coins, setCoins] = useState(0)
  return (
    <Button size="lg" tone="gold" icon={<Sprite name="coin" playing={coins % 2 === 1} />} onClick={() => setCoins(coins + 1)}>
      {coins ? `${coins} collected` : 'Insert coin'}
    </Button>
  )
}
