import { Thinking, type ThinkingState } from '@/components/pixel'

const states: ThinkingState[] = ['thinking', 'searching', 'working', 'listening', 'writing', 'solving']
const say = (s: string) => s[0].toUpperCase() + s.slice(1)

export default function Demo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '28px 16px', width: '100%' }}>
      {states.map((s) => <Thinking key={s} state={s} label={say(s)} />)}
      {states.slice(0, 3).map((s) => <Thinking key={`${s} small`} state={s} size="sm" label={say(s)} />)}
    </div>
  )
}
