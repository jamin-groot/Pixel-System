// Writes public/r/*.json, the files the shadcn CLI reads. One per component, plus one with everything.
// public/r/js holds the same parts as plain JavaScript, with the types taken out.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import ts from 'typescript'
import { docs } from '../lib/docs.ts'

const from = 'components/pixel', to = 'public/r'
const read = (file) => readFileSync(`${from}/${file}`, 'utf8')

// The CLI renames files for JavaScript projects but leaves the types in, so we take them out ourselves.
const jsName = (file) => file.replace(/\.tsx$/, '.jsx').replace(/\.ts$/, '.js')
const made = new Map()
function toJs(file) {
  if (!/\.tsx?$/.test(file)) return read(file)
  if (!made.has(file)) made.set(file, ts.transpileModule(read(file), { fileName: file, compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.Preserve, verbatimModuleSyntax: true } }).outputText)
  return made.get(file)
}

function write(name, title, description, files) {
  // Fail here rather than in someone's project if a component imports a file that is not listed.
  for (const file of files) for (const [, dep] of read(file).matchAll(/from '\.\/([\w-]+)'/g)) {
    if (!files.some((f) => f.replace(/\.tsx?$/, '') === dep)) throw new Error(`${name}: ${file} needs ${dep}, which is not in its file list`)
  }
  const save = (dir, name, rename, content) => writeFileSync(`${dir}/${name}.json`, JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema/registry-item.json', name, type: 'registry:item', title, description,
    files: files.map((f) => ({ path: `${from}/${rename(f)}`, type: 'registry:file', target: `${from}/${rename(f)}`, content: content(f) })),
  }, null, 2) + '\n')
  save(to, name, (f) => f, read)
  save(`${to}/js`, name, jsName, toJs)
}

rmSync(to, { recursive: true, force: true })
mkdirSync(`${to}/js`, { recursive: true })
for (const d of docs) write(d.slug, d.title, d.summary, [...d.needs, 'pixel.css'])
write('pixel-system', 'Pixel-System', 'Every component.', readdirSync(from).sort())
console.log(`${2 * (docs.length + 1)} registry files written`)
