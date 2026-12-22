import { BarChart, Card } from '@/components/pixel'

const orders = [['Mon', 42], ['Tue', 51], ['Wed', 47], ['Thu', 63], ['Fri', 88], ['Sat', 104], ['Sun', 76]] as const

export default function Demo() {
  return (
    <div style={{ width: '100%' }}>
      <Card title="Orders by weekday" note="Average over four weeks">
        <BarChart label="Orders by weekday" series={['Orders']} data={orders.map(([label, n]) => ({ label, values: [n] }))} height={240} />
      </Card>
    </div>
  )
}
