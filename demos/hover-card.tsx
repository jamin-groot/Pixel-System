import { Avatar, HoverCard } from '@/components/pixel'

export default function Demo() {
  return (
    <div style={{ minHeight: 190, color: 'var(--px-ink)', font: '400 16px/1.5 var(--px-font-text)' }}>
      Shift planned by{' '}
      <HoverCard card={
        <span style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 12px', alignItems: 'center' }}>
          <Avatar name="Ada Moreno" /><strong>Ada Moreno</strong>
          <span style={{ gridColumn: 2, color: 'var(--px-muted)' }}>Runs the harbour kitchen. On shift until 18:00.</span>
        </span>
      }><a href="#ada" style={{ color: 'var(--px-accent)' }}>Ada</a></HoverCard>{' '}this morning.
    </div>
  )
}
