'use client'
import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { Alert, AppShell, Avatar, Badge, BarChart, Button, Card, DateRange, Dialog, Empty, Icon, Input, LineChart, Menu, Select, Slider, Sprite, Stat, Switch, Table, Textarea, Toast, type Column, type Range } from '@/components/pixel'
import { ThemeToggle } from '@/components/site/chrome'
import { days, firstOrders, items, price, type Order, type Status } from './data'
import './example.css'

const tone = { Waiting: 'warning', Cooking: 'info', Delivered: 'good', Cancelled: 'danger' } as const
const pounds = (n: number) => `£${Math.round(n).toLocaleString('en-GB')}`
const exact = (n: number) => `£${n.toFixed(2)}`
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
const change = (now: number, before: number) => (before ? ((now - before) / before) * 100 : 0)
type Place = 'Overview' | 'Orders' | 'Settings'

export function Dashboard() {
  const [place, setPlace] = useState<Place>('Overview')
  const [orders, setOrders] = useState(firstOrders)
  const [adding, setAdding] = useState(false)
  const [cancelling, setCancelling] = useState<Order | null>(null)
  const [news, setNews] = useState('')

  const mark = (id: string, status: Status) => { setOrders((all) => all.map((o) => (o.id === id ? { ...o, status } : o))); setNews(`Order ${id} is now ${status.toLowerCase()}.`) }
  const open = orders.filter((o) => o.status === 'Waiting' || o.status === 'Cooking').length
  const columns: Column<Order>[] = [
    { key: 'id', label: 'Order', sort: (o) => o.id },
    { key: 'who', label: 'Customer', sort: (o) => o.who, cell: (o) => <span className="ex-who"><Avatar name={o.who} scale={3} />{o.who}</span> },
    { key: 'item', label: 'Item', sort: (o) => o.item },
    { key: 'via', label: 'Via' },
    { key: 'status', label: 'Status', sort: (o) => o.status, cell: (o) => <Badge tone={tone[o.status]}>{o.status}</Badge> },
    { key: 'at', label: 'Time', numeric: true, sort: (o) => o.at },
    { key: 'total', label: 'Total', numeric: true, sort: (o) => o.total, cell: (o) => exact(o.total) },
    { key: 'more', label: 'Actions', hideLabel: true, numeric: true, cell: (o) => {
      const done = o.status === 'Delivered' || o.status === 'Cancelled'
      return <Menu label={`Actions for order ${o.id}`} items={[
        { label: 'Start cooking', icon: 'right', disabled: o.status !== 'Waiting', onSelect: () => mark(o.id, 'Cooking') },
        { label: 'Mark delivered', icon: 'check', disabled: done, onSelect: () => mark(o.id, 'Delivered') },
        { label: 'Cancel order', icon: 'trash', danger: true, disabled: done, onSelect: () => setCancelling(o) },
      ]} />
    } },
  ]

  return (
    <>
      <AppShell brand={<><Sprite name="burger" scale={2} />Burger Bay</>} title={<h1>{place}</h1>}
        nav={[
          { items: ([['Overview', 'home'], ['Orders', 'box'], ['Settings', 'settings']] as const).map(([label, icon]) => ({ label, icon, current: place === label, count: label === 'Orders' ? open : undefined, onSelect: () => setPlace(label) })) },
          { label: 'Pixel-System', items: [{ label: 'Back to the docs', icon: 'left', href: '/docs' }] },
        ]}
        linkAs={Link}
        actions={<><ThemeToggle /><Button size="xs" icon={<Icon name="plus" scale={1} />} onClick={() => setAdding(true)}>New order</Button></>}
        footer={<div className="ex-who"><Avatar name="Ada Moss" /><span>Ada Moss<small>Manager</small></span></div>}>
        <main className="ex">
          {place === 'Overview' && <Overview orders={orders} columns={columns} onAll={() => setPlace('Orders')} />}
          {place === 'Orders' && <Orders orders={orders} columns={columns} />}
          {place === 'Settings' && <Settings onSave={() => setNews('Settings saved.')} />}
        </main>
      </AppShell>
      <NewOrder open={adding} onClose={() => setAdding(false)} onAdd={(o) => {
        const id = String(Math.max(...orders.map((x) => +x.id)) + 1)
        setOrders([{ ...o, id }, ...orders]); setAdding(false); setNews(`Order ${id} added for ${o.who}.`)
      }} />
      <Dialog open={!!cancelling} onClose={() => setCancelling(null)} title={`Cancel order ${cancelling?.id}?`}
        actions={<><Button tone="paper" size="sm" onClick={() => setCancelling(null)}>Keep it</Button><Button tone="red" size="sm" onClick={() => { mark(cancelling!.id, 'Cancelled'); setCancelling(null) }}>Cancel order</Button></>}>
        <p>{cancelling?.who} gets a refund of {exact(cancelling?.total ?? 0)}. This cannot be undone.</p>
      </Dialog>
      <Toast open={!!news} onClose={() => setNews('')} sprite="burger">{news}</Toast>
    </>
  )
}

function Overview({ orders, columns, onAll }: { orders: Order[]; columns: Column<Order>[]; onAll: () => void }) {
  // Half the sample is kept back, so every period has one before it to compare with.
  const min = days[days.length / 2].date, max = days.at(-1)!.date
  const [period, setPeriod] = useState<Range>({ from: days.at(-30)!.date, to: max })
  const start = days.findIndex((d) => d.date === period.from), end = days.findIndex((d) => d.date === period.to) + 1
  const n = end - start, now = days.slice(start, end), before = days.slice(start - n, start), versus = n === 1 ? 'on the day before' : `on the ${n} days before`
  const money = (d: (typeof days)[number]) => d.online + d.counter
  const total = sum(now.map(money)), count = sum(now.map((d) => d.orders)), oldTotal = sum(before.map(money)), oldCount = sum(before.map((d) => d.orders))
  const refunds = sum(now.map((d) => d.refunds)), oldRefunds = sum(before.map((d) => d.refunds))
  const bins = Array.from({ length: Math.min(n, 12) }, (_, i) => now.slice(Math.floor((i * n) / Math.min(n, 12)), Math.floor(((i + 1) * n) / Math.min(n, 12))))
  const trend = (of: (d: (typeof days)[number]) => number) => (n > 1 ? bins.map((b) => sum(b.map(of)) / b.length) : undefined)
  const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => { const d = now.filter((x) => x.weekday === (i + 1) % 7); return { label, values: [Math.round(sum(d.map((x) => x.orders)) / (d.length || 1))] } })
  return (
    <>
      <div className="ex-filters" data-period><DateRange label="Period" hideLabel value={period} onValueChange={(r) => setPeriod(r ?? { from: min, to: max })} min={min} max={max} today={max} locale="en-GB" /><span>Sample data, up to 21 December.</span></div>
      <div className="ex-stats">
        <Card><Stat label="Revenue" value={pounds(total)} change={change(total, oldTotal)} versus={versus} trend={trend(money)} /></Card>
        <Card><Stat label="Orders" value={count.toLocaleString('en-GB')} change={change(count, oldCount)} versus={versus} trend={trend((d) => d.orders)} /></Card>
        <Card><Stat label="Average order" value={exact(total / count)} change={change(total / count, oldTotal / oldCount)} versus={versus} trend={n > 1 ? bins.map((b) => sum(b.map(money)) / sum(b.map((d) => d.orders))) : undefined} /></Card>
        <Card><Stat label="Refunds" value={refunds} change={change(refunds, oldRefunds)} versus={versus} good="down" /></Card>
      </div>
      <div className="ex-charts">
        <Card title="Revenue per day" note="Online and at the counter"><LineChart label="Revenue per day, online and at the counter" series={['Online', 'Counter']} data={now.map((d) => ({ label: d.label, values: [d.online, d.counter] }))} format={pounds} /></Card>
        <Card title="Orders by weekday" note="Average per day"><BarChart label="Average orders by weekday" series={['Orders']} data={weekdays} height={292} /></Card>
      </div>
      <Card title="Latest orders" note="21 December" action={<Button size="xs" tone="paper" onClick={onAll}>See all</Button>} flush><Table label="Latest orders" columns={columns} rows={orders.slice(0, 6)} rowKey={(o) => o.id} /></Card>
    </>
  )
}

function Orders({ orders, columns }: { orders: Order[]; columns: Column<Order>[] }) {
  const [find, setFind] = useState('')
  const [status, setStatus] = useState('All')
  const q = find.trim().toLowerCase()
  const rows = orders.filter((o) => (status === 'All' || o.status === status) && `${o.id} ${o.who} ${o.item}`.toLowerCase().includes(q))
  return (
    <>
      <div className="ex-filters">
        <Input label="Search orders" hideLabel icon="search" type="search" placeholder="Search orders" value={find} onChange={(e) => setFind(e.target.value)} />
        <Select label="Status" hideLabel value={status} onChange={(e) => setStatus(e.target.value)} options={['All', 'Waiting', 'Cooking', 'Delivered', 'Cancelled'].map((s) => ({ value: s, label: s === 'All' ? 'All statuses' : s }))} />
      </div>
      <Card flush><Table key={`${q} ${status}`} label="All orders" columns={columns} rows={rows} rowKey={(o) => o.id} pageSize={10} empty={<Empty title="No orders match" action={<Button size="xs" tone="paper" onClick={() => { setFind(''); setStatus('All') }}>Clear filters</Button>}>Try another name or status.</Empty>} /></Card>
    </>
  )
}

function Settings({ onSave }: { onSave: () => void }) {
  const [taking, setTaking] = useState(true)
  return (
    <form className="ex-form" onSubmit={(e) => { e.preventDefault(); onSave() }}>
      {!taking && <Alert tone="warning" title="Online orders are paused">Customers can still order at the counter.</Alert>}
      <Card title="Shop"><div className="ex-fields"><Input label="Shop name" defaultValue="Burger Bay" required /><Input label="Closing time" type="time" defaultValue="21:00" required /><Textarea label="Message on receipts" defaultValue="Thanks for stopping by." hint="Up to two short lines." /></div></Card>
      <Card title="Ordering"><div className="ex-fields"><Switch label="Take online orders" checked={taking} onChange={(e) => setTaking(e.target.checked)} /><Switch label="Ring the bell for new orders" defaultChecked /><Slider label="Longest wait to promise" min={10} max={60} step={5} defaultValue={25} format={(n) => `${n} min`} /></div></Card>
      <div><Button type="submit" size="sm">Save settings</Button></div>
    </form>
  )
}

function NewOrder({ open, onClose, onAdd }: { open: boolean; onClose: () => void; onAdd: (o: Omit<Order, 'id'>) => void }) {
  const [error, setError] = useState('')
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget), who = String(f.get('who')).trim(), item = String(f.get('item'))
    if (!who) { setError('Add a name so we can call it out.'); return }
    setError('')
    const t = new Date()
    onAdd({ who, item, via: 'Counter', status: 'Waiting', total: price(item) * +String(f.get('count')), at: `${String(t.getHours()).padStart(2, '0')}:${String(t.getMinutes()).padStart(2, '0')}` })
  }
  return (
    <Dialog open={open} onClose={() => { setError(''); onClose() }} title="New order" actions={<><Button tone="paper" size="sm" onClick={onClose}>Never mind</Button><Button size="sm" type="submit" form="new-order">Add order</Button></>}>
      <form id="new-order" className="ex-fields" onSubmit={submit} noValidate>
        <Input label="Customer" name="who" autoComplete="off" error={error} />
        <Select label="Item" name="item" options={items.map((i) => ({ value: i, label: `${i}, ${exact(price(i))}` }))} />
        <Select label="How many" name="count" options={['1', '2', '3', '4'].map((v) => ({ value: v, label: v }))} />
      </form>
    </Dialog>
  )
}
