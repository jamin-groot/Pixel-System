import { Tabs } from '@/components/pixel'

export default function Demo() {
  return (
    <Tabs label="Inventory" items={[
      { value: 'food', label: 'Food', content: 'One burger, slightly squashed.' },
      { value: 'tools', label: 'Tools', content: 'A watering can and a very small ladder.' },
      { value: 'junk', label: 'Junk', content: 'Fourteen coins that no shop accepts.' },
    ]} />
  )
}
