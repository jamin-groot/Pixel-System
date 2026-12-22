export type Status = 'Waiting' | 'Cooking' | 'Delivered' | 'Cancelled'
export type Order = { id: string; who: string; item: string; via: 'Online' | 'Counter'; status: Status; total: number; at: string }

/** Sample data. The same numbers every time, so the page renders the same on server and client. */
function dice(seed: number) { return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32) }

const roll = dice(7)
const lastDay = Date.UTC(2026, 11, 21), day = 86_400_000
const short = (t: number) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })

export const days = Array.from({ length: 180 }, (_, i) => {
  const t = lastDay - (179 - i) * day, weekday = new Date(t).getUTCDay()
  const busy = [1.15, 0.7, 0.75, 0.85, 0.95, 1.35, 1.5][weekday] * (0.8 + i / 450)
  const online = Math.round(34 * busy * (0.8 + roll() * 0.4)), counter = Math.round(26 * busy * (0.8 + roll() * 0.4))
  const spend = 14 + roll() * 4
  return { date: new Date(t).toISOString().slice(0, 10), label: short(t), weekday, orders: online + counter, online: Math.round(online * spend), counter: Math.round(counter * spend * 0.85), refunds: roll() < 0.3 ? 1 + Math.floor(roll() * 2) : 0 }
})

const names = ['Ines Vale', 'Tom Hale', 'Mina Roy', 'Owen Birch', 'Sara Lind', 'Joe Marsh', 'Lena Fox', 'Raj Patel', 'Amy Stone', 'Kofi Mensah', 'Nora Quinn', 'Luis Prado']
const menu: [string, number][] = [['Bay burger', 9.5], ['Double bay', 12.75], ['Garden burger', 9], ['Fish bun', 10.25], ['Fries and shake', 7.5], ['Family box', 34]]
export const items = menu.map(([n]) => n)
export const price = (item: string) => menu.find(([n]) => n === item)![1]

export const firstOrders: Order[] = Array.from({ length: 36 }, (_, i) => {
  const [item, cost] = menu[Math.floor(roll() * menu.length)], r = roll()
  const status: Status = i < 3 ? 'Waiting' : i < 7 ? 'Cooking' : r < 0.12 ? 'Cancelled' : 'Delivered'
  const mins = 20 * 60 + 40 - i * 13
  return { id: String(1048 - i), who: names[Math.floor(roll() * names.length)], item, via: roll() < 0.57 ? 'Online' : 'Counter', status, total: cost * (1 + Math.floor(roll() * 2)), at: `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}` }
})
