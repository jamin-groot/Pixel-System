import { Breadcrumb } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <Breadcrumb items={[{ label: 'Home', href: '#', icon: 'home' }, { label: 'Menu', href: '#' }, { label: 'Burgers' }]} />
      <Breadcrumb items={[{ label: 'Home', href: '#', icon: 'home' }, { label: 'Shops', href: '#' }, { label: 'Harbour', href: '#' }, { label: 'Kitchen', href: '#' }, { label: 'Stock', href: '#' }, { label: 'Buns' }]} />
    </div>
  )
}
