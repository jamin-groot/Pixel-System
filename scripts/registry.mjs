// Writes public/r/*.json, the files the shadcn CLI reads. One per component, plus one with everything.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { docs } from '../lib/docs.ts'

const from = 'components/pixel', to = 'public/r'
const read = (file) => readFileSync(`${from}/${file}`, 'utf8')

function write(name, title, description, files) {
  // Fail here rather than in someone's project if a component imports a file that is not listed.
  for (const file of files) for (const [, dep] of read(file).matchAll(/from '\.\/([\w-]+)'/g)) {
    if (!files.some((f) => f.replace(/\.tsx?$/, '') === dep)) throw new Error(`${name}: ${file} needs ${dep}, which is not in its file list`)
  }
  const item = {
    $schema: 'https://ui.shadcn.com/schema/registry-item.json', name, type: 'registry:item', title, description,
    files: files.map((f) => ({ path: `${from}/${f}`, type: 'registry:file', target: `${from}/${f}`, content: read(f) })),
  }
  writeFileSync(`${to}/${name}.json`, JSON.stringify(item, null, 2) + '\n')
}

rmSync(to, { recursive: true, force: true })
mkdirSync(to, { recursive: true })
for (const d of docs) write(d.slug, d.title, d.summary, [...d.needs, 'pixel.css'])
write('pixel-system', 'Pixel-System', 'Every component.', readdirSync(from).sort())
console.log(`${docs.length + 1} registry files written`)
