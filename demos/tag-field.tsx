'use client'
import { useState } from 'react'
import { TagField } from '@/components/pixel'

export default function Demo() {
  const [tags, setTags] = useState(['Cheese', 'Bacon'])
  return <div style={{ width: '100%', maxWidth: 340 }}><TagField label="Toppings" value={tags} onValueChange={setTags} max={8} placeholder="Add a topping" hint="Press Enter after each one." /></div>
}
