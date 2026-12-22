// Runs the install command in small made-up projects. Start with `npm run test:cli`.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { test } from 'node:test'

const command = resolve('cli/index.mjs')
const react = JSON.stringify({ dependencies: { react: '^19.0.0' } })
function project(t, files = {}) {
  const root = mkdtempSync(join(tmpdir(), 'pixel-cli-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  for (const [path, text] of Object.entries({ 'package.json': react, ...files })) { mkdirSync(dirname(join(root, path)), { recursive: true }); writeFileSync(join(root, path), text) }
  const at = (...path) => join(root, ...path)
  return { at, run: (...args) => { const r = spawnSync(process.execPath, [command, ...args], { cwd: root, encoding: 'utf8' }); return { ok: r.status === 0, out: r.stdout + r.stderr } }, has: (path) => existsSync(at(path)), read: (path) => readFileSync(at(path), 'utf8') }
}
const ts = { 'tsconfig.json': '{ // note\n "compilerOptions": { "paths": { "@/*": ["./src/*"], }, },\n}' }

test('adds a component with what it needs, where the alias points', (t) => {
  const p = project(t, ts), { ok, out } = p.run('add', 'Button')
  assert.ok(ok, out)
  assert.ok(p.has('src/components/pixel/button.tsx') && p.has('src/components/pixel/pixel.css'))
  assert.match(out, /import '@\/components\/pixel\/pixel\.css'/)
  assert.match(out, /import \{ Button \} from '@\/components\/pixel\/button'/)
})
test('JavaScript projects get JavaScript', (t) => {
  const p = project(t); p.run('add', '--all')
  const files = readdirSync(p.at('components/pixel'))
  assert.ok(files.includes('button.jsx') && files.includes('index.js') && !files.some((f) => /\.tsx?$/.test(f)))
})
test('an alias in tsconfig.app.json is found, and src is used without one', (t) => {
  const vite = project(t, { 'tsconfig.json': '{"files":[]}', 'tsconfig.app.json': '{"compilerOptions":{"baseUrl":"./app","paths":{"@/*":["*"]}}}' }); vite.run('add', 'kbd')
  assert.ok(vite.has('app/components/pixel/kbd.tsx'))
  const bare = project(t, { 'src/main.jsx': '' }), { out } = bare.run('add', 'kbd')
  assert.ok(bare.has('src/components/pixel/kbd.jsx')); assert.match(out, /import '\.\/src\/components\/pixel\/pixel\.css'/)
})
test('changed files are kept, unless told otherwise', (t) => {
  const p = project(t, ts); p.run('add', 'button'); appendFileSync(p.at('src/components/pixel/button.tsx'), '// mine\n')
  assert.match(p.run('update').out, /Kept your version of 1 file/); assert.match(p.read('src/components/pixel/button.tsx'), /mine/)
  assert.match(p.run('update').out, /Kept/)
  p.run('add', 'button', '--overwrite'); assert.doesNotMatch(p.read('src/components/pixel/button.tsx'), /mine/)
})
test('update replaces untouched older files, and Windows line endings are not a change', (t) => {
  const p = project(t, ts), file = 'src/components/pixel/button.tsx'; p.run('add', 'button')
  const mine = p.read(file); writeFileSync(p.at(file), mine.replace(/\n/g, '\r\n')); assert.match(p.run('update').out, /up to date/)
  // Pretend an older version wrote it: other text, with that text's mark in the record.
  const log = JSON.parse(p.read('src/components/pixel/.pixel-system.json')), css = 'src/components/pixel/pixel.css'
  writeFileSync(p.at(css), 'old'); log.files['pixel.css'] = 'cba06b5736faf67e'; writeFileSync(p.at('src/components/pixel/.pixel-system.json'), JSON.stringify(log))
  assert.match(p.run('add', 'kbd').out, /Updated 1 file/); assert.ok(p.read(css).length > 1000)
})
test('a file it did not write is never replaced', (t) => {
  const p = project(t, { ...ts, 'src/components/pixel/button.tsx': 'theirs' }); assert.match(p.run('add', 'button').out, /Kept/); assert.equal(p.read('src/components/pixel/button.tsx'), 'theirs')
})
test('a dry run writes nothing', (t) => { const p = project(t); assert.match(p.run('add', '--all', '--dry-run').out, /Would add/); assert.ok(!p.has('components')) })
test('mistakes are explained', (t) => {
  const p = project(t), say = (...args) => { const r = p.run(...args); assert.ok(!r.ok); assert.doesNotMatch(r.out, /\n\s+at /); return r.out }
  assert.match(say('add', 'buton'), /Did you mean button/); assert.match(say('add', 'butn'), /Did you mean button/); assert.match(say('add'), /Say which/); assert.match(say('button'), /add button/); assert.match(say('update'), /Nothing to update/); assert.match(say('add', 'kbd', '--nope'), /--nope/); assert.match(say('add', '__proto__'), /no component/)
  rmSync(p.at('package.json')); assert.match(say('add', 'kbd'), /no package\.json/)
})
test('old React is pointed out', (t) => assert.match(project(t, { 'package.json': '{"dependencies":{"react":"^18.3.0"}}' }).run('add', 'kbd').out, /You have React 18/))
test('list and version', (t) => { const p = project(t); assert.match(p.run('list').out, /context-menu/); assert.match(p.run('--version').out, /^\d+\.\d+\.\d+/) })
