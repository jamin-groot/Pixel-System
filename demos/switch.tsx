import { Switch } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 8, width: 'min(100%, 280px)' }}>
      <Switch label="Sound effects" defaultChecked />
      <Switch label="Background music" />
    </div>
  )
}
