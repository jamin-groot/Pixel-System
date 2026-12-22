'use client'
import { useState } from 'react'
import { Empty, Icon, iconGroups, Input, Segmented, type IconName } from '@/components/pixel'

// Other words people may search for.
const words: Partial<Record<IconName, string>> = {
  home: 'house start', grid: 'apps', sliders: 'filters adjust', settings: 'gear cog preferences', dashboard: 'overview layout', external: 'open new tab', refresh: 'reload sync', close: 'x cancel remove', check: 'tick done', edit: 'pencil write', trash: 'delete bin', save: 'disk', send: 'paper plane', login: 'sign in', logout: 'sign out leave', chart: 'bar graph analytics reports', trend: 'line graph analytics', pie: 'graph', database: 'storage', gauge: 'speed performance', code: 'developer brackets', terminal: 'console', user: 'person account profile', users: 'people team customers', contact: 'id card', like: 'thumb up', dislike: 'thumb down', crown: 'premium admin', box: 'package orders product', bag: 'shopping', store: 'shop', truck: 'delivery shipping', receipt: 'invoice bill', card: 'payment credit', coin: 'money', percent: 'discount', mail: 'email letter', chat: 'message comment', bell: 'notifications', call: 'phone', announce: 'megaphone marketing', globe: 'language world web', calendar: 'date', clock: 'time', hourglass: 'waiting', attach: 'paperclip', image: 'photo picture', info: 'about', help: 'question support', success: 'tick done', error: 'failed', warning: 'alert', blocked: 'ban', star: 'favourite', heart: 'love favourite', bookmark: 'saved', bolt: 'energy fast', fire: 'hot popular', trophy: 'award', shield: 'security', lock: 'password private', eye: 'show view', eyeOff: 'hide', fingerprint: 'touch id security', mobile: 'phone', desktop: 'computer monitor', sound: 'volume speaker', place: 'location pin address', briefcase: 'work', sun: 'light', moon: 'dark night', drop: 'water', leaf: 'eco plant', food: 'burger', cup: 'coffee', hammer: 'tools build', idea: 'light bulb', rocket: 'launch',
}

export function IconBrowser() {
  const [find, setFind] = useState('')
  const [state, setState] = useState<'inactive' | 'active'>('inactive')
  const [copied, setCopied] = useState('')
  const q = find.trim().toLowerCase()
  const active = state === 'active'
  const groups = Object.entries(iconGroups).map(([group, set]) => [group, (Object.keys(set) as IconName[]).filter((n) => `${n} ${words[n] ?? ''} ${group}`.toLowerCase().includes(q))] as const).filter(([, names]) => names.length)

  async function copy(name: IconName) {
    try { await navigator.clipboard.writeText(`<Icon name="${name}"${active ? ' active' : ''} />`); setCopied(name) } catch { setCopied('') }
  }

  return (
    <>
      <div className="icon-bar">
        <Input label="Search icons" hideLabel icon="search" type="search" placeholder="Search icons" value={find} onChange={(e) => setFind(e.target.value)} />
        <Segmented label="State" value={state} onValueChange={setState} options={[{ value: 'inactive', label: 'Inactive' }, { value: 'active', label: 'Active' }]} />
      </div>
      <p className="px-hidden" role="status">{copied && `Copied ${copied}`}</p>
      {groups.map(([group, names]) => (
        <div key={group} className="icon-group"><h3>{group}</h3>
          <ul>{names.map((n) => <li key={n}><button type="button" onClick={() => copy(n)} aria-label={`Copy ${n}`}><Icon name={n} scale={3} active={active} /><span>{copied === n ? 'Copied' : n}</span></button></li>)}</ul></div>
      ))}
      {!groups.length && <Empty title="No icons match">Try a simpler word, or draw your own below.</Empty>}
    </>
  )
}
