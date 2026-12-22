import { Avatar, Badge, Card } from '@/components/pixel'
import { people } from './data'

export default function Demo() {
  return (
    <div style={{ width: '100%', maxWidth: 340 }}>
      <Card title="On shift" note="Until 17:00" action={<Badge tone="leaf">Open</Badge>}>
        <ul style={{ display: 'grid', gap: 12, margin: 0, padding: 0, listStyle: 'none' }}>
          {people.map(([name, job]) => (
            <li key={name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Avatar name={name} /><span style={{ flex: 1 }}>{name}</span><span style={{ color: 'var(--px-muted)' }}>{job}</span></li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
