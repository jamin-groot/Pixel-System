import { Select } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ width: '100%', maxWidth: 260 }}>
      <Select label="Status" defaultValue="cooking" options={[{ value: 'all', label: 'All orders' }, { value: 'waiting', label: 'Waiting' }, { value: 'cooking', label: 'Cooking' }, { value: 'delivered', label: 'Delivered' }, { value: 'cancelled', label: 'Cancelled' }]} />
    </div>
  )
}
