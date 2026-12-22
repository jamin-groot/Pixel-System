'use client'
import { Card, LineChart } from '@/components/pixel'
import { pounds, week } from './data'

export default function Demo() {
  return (
    <div style={{ width: '100%' }}>
      <Card title="Online revenue per day" note="15 to 21 December">
        <LineChart label="Online revenue per day" series={['Online']} data={week.map((d) => ({ label: d.label, values: [d.values[0]] }))} format={pounds} height={220} />
      </Card>
    </div>
  )
}
