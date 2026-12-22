/**
 * Every sprite is drawn as rows of letters: one letter is one pixel, "." is empty.
 * Leave the outline out. Sprite adds it, so all objects share one line weight.
 */
export const palette = {
  e: '#17161f', w: '#ffffff', l: '#e4e2dd', L: '#b3b0ae',
  r: '#ec2f45', R: '#ab1a36', y: '#ffd23f', d: '#f0a51f', o: '#f47b20', O: '#c4541a',
  g: '#6cc04a', G: '#3c8a3f', b: '#4d8dff', B: '#1b35c9', s: '#bfe3ff', p: '#ff9ec4', t: '#d9734a', T: '#a94f35', n: '#7a4a35',
} as const

export type SpriteMove = 'hop' | 'beat' | 'turn' | 'grow' | 'sway' | 'squash' | 'wiggle' | 'float' | 'waddle'
/** `move` is what it does when pointed at. Without one it hops. */
export type SpriteDef = { frames: string[][]; outline?: false; move?: SpriteMove }

const duckTop = [
  '........yyyy...', '.......ywyyyy..', '.......yyyeyy..', '.......yyyyyooo', '.......yyyyyoo.', 'y.......yyyy...',
  'yyy....yyyyy...', 'yyyyyyyyyyyyy..', '.yyydddyyyyyy..', '.yyyyddddyyyd..', '..yyyyyyyydd...', '...dddddddd....',
]
const pot = ['tttttttttt', 'TTTTTTTTTT', '.tttttttT.', '.tttttttT.', '.tttttttT.', '..tttttT..']

export const sprites = {
  duck: { move: 'waddle', frames: [[...duckTop, '....o....o.....', '....oo...oo....'], [...duckTop, '......oo.......', '......ooo......']] },
  heart: { move: 'beat', frames: [['.rr...rr.', 'rwwr.rrrr', 'rwrrrrrrr', 'rrrrrrrrR', '.rrrrrrR.', '..rrrrR..', '...rRR...', '....R....']] },
  heartEmpty: { move: 'beat', frames: [['.ll...ll.', 'llll.llll', 'lllllllll', 'lllllllll', '.lllllll.', '..lllll..', '...lll...', '....l....']] },
  coin: { frames: [
    ['...yyyy...', '.yywwyyyy.', '.ywyyyydd.', 'yywyddyydd', 'yyyyddyydd', 'yyyyddyydd', 'yyyyddyydd', '.yyyyyydd.', '.yyyydddd.', '...dddd...'],
    ['....yy....', '...ywyd...', '...ywyd...', '...yyyd...', '...yydd...', '...yydd...', '...yyyd...', '...yyyd...', '...yydd...', '....dd....'],
  ] },
  spark: { move: 'turn', outline: false, frames: [['....y....', '....y....', '....y....', '...ydy...', '..ydwdy..', 'yyywwwyyy', '..ydwdy..', '...ydy...', '....y....', '....y....', '....y....']] },
  seed: { move: 'wiggle', frames: [['..........', '..........', '..........', '..........', '..........', '..........', ...pot]] },
  sprout: { move: 'sway', frames: [['..........', '..........', '..........', '...g..g...', '...ggGG...', '....G.....', ...pot]] },
  plant: { move: 'sway', frames: [['....gg....', '...gggG...', 'gg..gG.gg.', 'gggGG.ggG.', '.ggGG.gG..', '....GG....', ...pot]] },
  bloom: { move: 'sway', frames: [['...pppp...', '...pyyp...', 'gg.pppp.gg', 'gggGG.gggG', '.ggGGggG..', '....GG....', ...pot]] },
  computer: { frames: [['wwwwwwwwwwwwwl', 'wBBBBBBBBBBBBl', 'wBbbbbbbbbbbbl', 'wBbbwbbbbwbbbl', 'wBbbwbbbbwbbbl', 'wBbbbbbbbbbbbl', 'wBbbwbbbbwbbbl', 'wBbbbwwwwbbbbl', 'wBbbbbbbbbbbbl', 'lllllllllllllL', '....LLLLLL....', 'wwwwwwwwwwwwwl', 'wlllllllllgrlL', 'LLLLLLLLLLLLLL']] },
  burger: { move: 'squash', frames: [['....dddddd....', '..ddwdyddwdd..', '.dwyydddydddo.', '.dyddddddddoo.', '.oooooooooooo.', 'gggGgggGggggGg', '.rrrrRrrrrRrr.', 'yyyyyyyyyyyyyy', '.nnnynnnnnynn.', '.nnnnnnnnnnnn.', '.dddddddddddo.', '..oooooooooo..']] },
  mail: { move: 'wiggle', frames: [['wwwwwwwwwwwwww', 'lwwwwwwwwwwwwl', 'wlwwwwwwwwwwlw', 'wwlwwwwwwwwlww', 'wwwlwwrrwwlwww', 'wwwwlrwrrlwwww', 'wwwwwrrrrwwwww', 'wwwwwwrrwwwwww', 'wwwwwwwwwwwwww', 'llllllllllllll']] },
  ghost: { move: 'float', frames: [['....wwww....', '..wwwwwwww..', '.wwwwwwwwws.', '.wwewwwewws.', '.wwewwwewws.', 'wwpwwwwwpwss', 'wwwwweewwwss', '.wwwwwwwwws.', '.wwwwwwwwws.', '..wwwwwwwwss', '...wwwwwwwss', '.....wwwwsss', '........sss.', '..........s.']] },
  sun: { move: 'turn', frames: [['.....y.....', '.y.......y.', '....yyy....', '...yywyy...', '..yywyyyd..', 'y.ywyyydd.y', '..yyyyydd..', '...yyydd...', '....ddd....', '.y.......y.', '.....y.....']], outline: false },
  moon: { move: 'sway', frames: [['...ssss..', '..sssl...', '.sssl....', '.ssss....', '.ssss....', '.sssss..s', '..sssssss', '...lllll.']] },
} satisfies Record<string, SpriteDef>

export type SpriteName = keyof typeof sprites
