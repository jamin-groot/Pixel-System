'use client'
import { useState } from 'react'
import { Sprite, type SpriteName } from '@/components/pixel'

const all: SpriteName[] = ['duck', 'heart', 'burger', 'ghost', 'sun', 'bloom', 'coin']

export default function Demo() {
  const [on, setOn] = useState<SpriteName>('heart')
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
      {all.map((name) => (
        <button key={name} type="button" className="px-icon-btn" style={{ width: 64, height: 64, background: on === name ? 'var(--px-hover)' : undefined }} aria-label={name} aria-pressed={on === name} onClick={() => setOn(name)}>
          <Sprite name={name} />
        </button>
      ))}
    </div>
  )
}
