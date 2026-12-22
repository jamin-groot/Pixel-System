'use client'
import { Card, LineChart } from '@/components/pixel'
import { pounds, week } from './data'

export default function Demo() {
  return (
    <div style={{ width: '100%' }}>
      <Card title="Revenue per day" note="15 to 21 December">
        <LineChart label="Revenue per day" series={['Online', 'Counter']} data={week} format={pounds} height={240} />
      </Card>
    </div>
  )
}
