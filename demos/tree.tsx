import { Card, Tree } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ width: '100%', maxWidth: 320, minHeight: 330 }}>
      <Card>
        <Tree label="Files" value={undefined} defaultOpen={['menu']} items={[
          { id: 'menu', label: 'Menu', note: '3', children: [
            { id: 'burgers', label: 'Burgers', children: [{ id: 'classic', label: 'Classic.recipe' }, { id: 'double', label: 'Double.recipe' }] },
            { id: 'photo', label: 'Cover.png', icon: 'image' },
            { id: 'prices', label: 'Prices', icon: 'table' },
          ] },
          { id: 'shops', label: 'Shops', note: '2', children: [{ id: 'harbour', label: 'Harbour', icon: 'store' }, { id: 'station', label: 'Station', icon: 'store' }] },
          { id: 'notes', label: 'Notes', icon: 'document' },
        ]} />
      </Card>
    </div>
  )
}
