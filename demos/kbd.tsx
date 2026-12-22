import { Kbd } from '@/components/pixel'

const keys = [['Search', 'mod+K'], ['Save', 'mod+S'], ['Move around', 'up+down'], ['Close', 'esc']]

export default function Demo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'auto auto', gap: '12px 40px', alignItems: 'center', color: 'var(--px-ink)', font: '400 14px/1.5 var(--px-font-text)' }}>
      {keys.flatMap(([what, k]) => [<span key={what}>{what}</span>, <span key={k} style={{ textAlign: 'right' }}><Kbd keys={k} live /></span>])}
    </div>
  )
}
