'use client'
import { useState } from 'react'
import { Button, Checkbox, Popover } from '@/components/pixel'

const all = ['Waiting', 'Cooking', 'Delivered']

export default function Demo() {
  const [on, setOn] = useState(['Waiting', 'Cooking'])
  return (
    <Popover title="Show orders that are" icon="filter" button={`Status: ${on.length || 'none'}`}>
      {(close) => (
        <div style={{ display: 'grid', gap: 4 }}>
          {all.map((s) => <Checkbox key={s} label={s} checked={on.includes(s)} onChange={(e) => setOn(e.target.checked ? [...on, s] : on.filter((x) => x !== s))} />)}
          <div style={{ marginTop: 12 }}><Button size="sm" onClick={close}>Done</Button></div>
        </div>
      )}
    </Popover>
  )
}
