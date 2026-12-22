'use client'
import { useState } from 'react'
import { Icon } from '@/components/pixel'

const all = ['home', 'chart', 'bell', 'heart', 'star', 'bookmark', 'user'] as const

export default function Demo() {
  const [on, setOn] = useState<string[]>(['home', 'heart'])
  const flip = (name: string) => setOn(on.includes(name) ? on.filter((n) => n !== name) : [...on, name])
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
      {all.map((name) => (
        <button key={name} type="button" className="px-icon-btn" aria-label={name} aria-pressed={on.includes(name)} onClick={() => flip(name)}>
          <Icon name={name} active={on.includes(name)} />
        </button>
      ))}
    </div>
  )
}
