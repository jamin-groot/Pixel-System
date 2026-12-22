'use client'
import { useState } from 'react'
import { Rating } from '@/components/pixel'

export default function Demo() {
  const [stars, setStars] = useState(0)
  return (
    <div style={{ display: 'grid', gap: 24, minWidth: 280 }}>
      <Rating label="How was your burger?" value={stars} onValueChange={setStars} words={['Bad', 'Not great', 'Fine', 'Good', 'Wonderful']} />
      <Rating label="Average score" value={4.5} note="128 votes" />
    </div>
  )
}
