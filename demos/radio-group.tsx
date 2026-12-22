'use client'
import { useState } from 'react'
import { Card, RadioGroup } from '@/components/pixel'

export default function Demo() {
  const [way, setWay] = useState('collect')
  return (
    <Card>
      <RadioGroup label="How will they get it?" value={way} onValueChange={setWay} options={[
        { value: 'collect', label: 'Collect', hint: 'Ready in about 15 minutes.' },
        { value: 'deliver', label: 'Deliver', hint: 'Within 3 miles, for £2.50.' },
        { value: 'table', label: 'At the table', hint: 'Opens again at 17:00.', disabled: true },
      ]} />
    </Card>
  )
}
