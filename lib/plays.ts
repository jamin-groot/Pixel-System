import type { Hand } from '@/components/site/hand'

/** What happens in each preview. room is its height on wide screens and on phones, when a panel needs more than usual. */
type Play = { room?: [number, number]; top?: boolean; run: (h: Hand) => Promise<void> }

export const plays: Record<string, Play> = {
  'app-shell': { run: async (h) => { for (const place of ['Orders', 'Customers', 'Overview']) { await h.tap('.px-shell-link, .px-shell-tab', place); await h.wait(700) } } },
  accordion: { room: [440, 500], top: true, run: async (h) => { await h.tap('summary', 0); await h.tap('summary', 1); await h.wait(1000); await h.tap('summary', 1); await h.tap('summary', 2); await h.wait(1000) } },
  alert: { run: async (h) => { h.arrive('.px-alert', 320); await h.wait(4200) } },
  avatar: { run: async (h) => { await h.type('input', 0, 'Tom Hale'); await h.wait(700); await h.type('input', 0, 'Mina Roy'); await h.wait(700) } },
  badge: { run: async (h) => { h.arrive('.px-badge', 160); await h.wait(3600) } },
  'bar-chart': { run: async (h) => { await h.wait(500); await h.sweep('.px-chart svg', [.12, .4, .66, .8, .93]) } },
  'line-chart': { run: async (h) => { await h.wait(700); await h.sweep('.px-chart svg', [.12, .36, .52, .8, .93]) } },
  'line-chart-one': { run: async (h) => { await h.wait(700); await h.sweep('.px-chart svg', [.2, .52, .93]) } },
  button: { run: async (h) => { for (let i = 0; i < 4; i++) await h.tap('button') } },
  'button-async': { run: async (h) => { await h.tap('button'); await h.wait(2600); await h.tap('button') } },
  'button-props': { run: async (h) => { h.arrive('.px-btn', 60); await h.wait(900); for (const b of ['Cobalt', 'Leaf', 'Gold', 'Red', 'Paper', 'Medium', 'favourites']) await h.tap('button', b) } },
  card: { run: async (h) => { h.arrive('.px-card, .px-card li', 200); await h.wait(4200) } },
  checkbox: { run: async (h) => { await h.tap('label', 1); await h.tap('label', 0); await h.wait(500); await h.tap('label', 0) } },
  combobox: { room: [440, 480], top: true, run: async (h) => { await h.type('input', 0, 'zoe'); await h.tap('[role=option]', 'Zo'); await h.wait(800); await h.type('input', 0, 'mi'); await h.tap('[role=option]', 'Mina'); await h.wait(800) } },
  'date-field': { room: [460, 520], top: true, run: async (h) => { await h.tap('.px-field-btn'); await h.tap('[aria-label="Next month"]'); await h.tap('.px-day', '14 January'); await h.wait(1000) } },
  'date-range': { room: [540, 640], top: true, run: async (h) => {
    await h.tap('.px-range-btn'); await h.tap('.px-day', '3 December'); await h.to('.px-day', '10 December'); await h.wait(200); await h.tap('.px-day', '18 December'); await h.wait(900)
    await h.tap('.px-range-btn'); await h.tap('.px-range-quick button', 'Last 7'); await h.wait(900) } },
  dialog: { run: async (h) => { await h.tap('button'); await h.wait(1200); await h.tap('dialog footer button', 'Keep it'); await h.wait(700) } },
  empty: { run: async (h) => { h.arrive('.px-card', 0); await h.wait(700); await h.tap('button'); await h.wait(700) } },
  hearts: { run: async (h) => { for (const n of [4, 1, 3]) { await h.tap('label', n); await h.wait(300) } } },
  'sprite-states': { run: async (h) => { for (const n of ['duck', 'burger', 'ghost', 'sun', 'bloom', 'coin', 'heart']) { await h.tap('button', n); await h.wait(700) } } },
  'icon-states': { run: async (h) => { for (const n of ['bell', 'star', 'home', 'user', 'heart', 'heart', 'home']) await h.tap('button', n) } },
  input: { run: async (h) => { await h.type('input', 1, 'Ada Moss'); await h.type('input', 2, 'ada@burgerbay.com', 'ada@'); await h.wait(700) } },
  menu: { room: [386, 386], run: async (h) => { await h.tap('.px-menu-btn'); await h.tap('[role=menuitem]', 'Edit'); await h.wait(700); await h.tap('.px-menu-btn'); await h.tap('[role=menuitem]', 'Mark'); await h.wait(700) } },
  motion: { run: async (h) => { await h.tap('.px-btn', 0); await h.wait(1600); await h.tap('label', 'badly'); await h.tap('.px-btn', 0); await h.wait(1600); await h.tap('.px-btn', 'dialog'); await h.wait(700); await h.tap('dialog footer button'); await h.wait(500) } },
  popover: { room: [386, 420], run: async (h) => { await h.tap('.px-menu-btn'); await h.tap('.px-pop label', 'Delivered'); await h.tap('.px-pop label', 'Cooking'); await h.tap('.px-pop .px-btn', 'Done'); await h.wait(700) } },
  progress: { run: async (h) => { for (let i = 0; i < 4; i++) { await h.tap('button'); await h.wait(300) } } },
  'radio-group': { run: async (h) => { await h.tap('label', 'Deliver'); await h.wait(600); await h.tap('label', 'Collect'); await h.wait(600) } },
  screen: { run: async (h) => { await h.tap('.px-table button', 0); await h.wait(1200); await h.tap('.px-table button', 0); await h.wait(1600) } },
  segmented: { run: async (h) => { for (const d of ['90 days', '7 days', '30 days']) { await h.tap('label', d); await h.wait(300) } } },
  select: { room: [340, 380], top: true, run: async (h) => { for (const v of ['Delivered', 'Waiting', 'Cooking']) { await h.tap('.px-pick'); await h.wait(500); await h.tap('[role=option]', v); await h.wait(700) } } },
  slider: { run: async (h) => { await h.slide('input', 85); await h.slide('input', 15); await h.slide('input', 40) } },
  stat: { run: async (h) => { h.arrive('.px-card', 320); await h.wait(4200) } },
  switch: { run: async (h) => { await h.tap('label', 1); await h.tap('label', 0); await h.wait(500); await h.tap('label', 0) } },
  table: { run: async (h) => { await h.tap('th button', 'Total'); await h.wait(600); await h.tap('th button', 'Total'); await h.wait(600); await h.tap('.px-card button', 'Next'); await h.wait(900) } },
  tabs: { run: async (h) => { for (const t of ['Tools', 'Junk', 'Food']) { await h.tap('[role=tab]', t); await h.wait(600) } } },
  toast: { run: async (h) => { await h.tap('button'); await h.wait(1600); await h.tap('[aria-label=Dismiss]'); await h.wait(500) } },
  tooltip: { run: async (h) => { for (const n of [0, 1, 2]) { await h.to('.px-tip-by > button', n); await h.wait(1500) } h.leave(); await h.wait(400) } },
  bot: { room: [400, 460], run: async (h) => { for (const s of ['Working', 'Happy', 'Sleeping', 'Idle']) { await h.tap('label', s); await h.wait(2000) } } },
  thinking: { run: async (h) => { await h.wait(7600); await h.tap('button', 'Ask again'); await h.wait(1500) } },
  'thinking-states': { run: async (h) => { await h.wait(5000) } },
  message: { run: async (h) => { await h.wait(6000) } },
  'message-actions': { room: [400, 460], run: async (h) => {
    await h.tap('button', 'Answer again'); await h.wait(1500); await h.tap('button', 'Earlier answer'); await h.wait(500); await h.tap('button', 'Read aloud'); await h.wait(1400); await h.tap('button', 'Read aloud')
    await h.tap('button', 'Bad answer'); await h.wait(400); await h.tap('.px-pickable', 'Too long'); await h.tap('button', 'Send'); await h.wait(1900); await h.tap('button', 'Good answer'); await h.wait(700) } },
  composer: { run: async (h) => { await h.tap('button', 'Speak'); await h.wait(2000); await h.tap('button', 'Speak'); await h.type('textarea', 0, 'Plan the shifts for Friday'); await h.tap('button', 'Send'); await h.wait(3400); await h.tap('button', 'Stop'); await h.wait(500) } },
  'tool-call': { room: [460, 560], top: true, run: async (h) => { await h.wait(3800); await h.tap('.px-call-top', 'search_orders'); await h.wait(1600); await h.tap('.px-call-top', 'search_orders'); await h.tap('button', 'Try again'); await h.wait(2400) } },
  decisions: { room: [470, 520], top: true, run: async (h) => { await h.wait(500); await h.tap('.px-btn', 'Put it live'); await h.wait(1800); await h.tap('.px-btn', 'Let it end'); await h.wait(1800); await h.tap('.px-btn', 'Keep them'); await h.wait(2200) } },
  beam: { run: async (h) => { await h.wait(2600); await h.tap('label', 'Breathe'); await h.wait(2600); await h.tap('label', 'Line'); await h.wait(2800); await h.tap('.px-btn', 'Stop'); await h.wait(800); await h.tap('.px-btn', 'Start'); await h.wait(700) } },
  voice: { run: async (h) => { await h.wait(800); await h.tap('button'); await h.wait(4200); await h.tap('button'); await h.wait(1000) } },
  'voice-mic': { run: async (h) => { await h.to('button'); await h.wait(3000) } }, // never pressed for you: it would ask for the microphone
  'pixel-image': { room: [400, 420], run: async (h) => { await h.wait(4800); await h.tap('button', 'Make another'); await h.wait(4400) } },
  chat: { room: [520, 580], run: async (h) => { await h.type('textarea', 0, 'Which night was busiest?'); await h.tap('button', 'Send'); await h.wait(5200); await h.tap('.px-calls-top'); await h.wait(1600) } },
}
