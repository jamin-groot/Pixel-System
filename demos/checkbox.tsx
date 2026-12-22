import { Checkbox } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 4 }}>
      <Checkbox label="Feed the duck" defaultChecked />
      <Checkbox label="Water the plant" />
      <Checkbox label="Leave the house" disabled />
    </div>
  )
}
