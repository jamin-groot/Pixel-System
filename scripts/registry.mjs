// Writes cli/parts.json: what `npx pixel-system add` copies into projects, as TypeScript and as plain JavaScript.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import ts from 'typescript'
import { docs, site } from '../lib/docs.ts'

const from = 'components/pixel'
const { version } = JSON.parse(readFileSync('cli/package.json', 'utf8'))
if (version.replace(/\.0$/, '') !== site.version) throw new Error(`cli/package.json says ${version}, but the site says ${site.version}`)

const files = readdirSync(from).filter((file) => /\.(tsx?|css)$/.test(file)).sort()
const typed = Object.fromEntries(files.map((file) => [file, readFileSync(`${from}/${file}`, 'utf8')]))
const toJs = (file) => (/\.tsx?$/.test(file) ? ts.transpileModule(typed[file], { fileName: file, compilerOptions: { target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, jsx: ts.JsxEmit.Preserve, verbatimModuleSyntax: true } }).outputText : typed[file])

const items = Object.fromEntries(docs.map((d) => [d.slug, { group: d.group, about: d.summary, files: [...d.needs, 'pixel.css'] }]))
// Fail here rather than in someone's project if a component needs a file that is not listed.
for (const [name, item] of Object.entries(items)) for (const file of item.files) {
  if (!typed[file]) throw new Error(`${name}: there is no ${file}`)
  for (const [, dep] of typed[file].matchAll(/from '\.\/([\w-]+)'/g)) if (!item.files.some((f) => f.replace(/\.tsx?$/, '') === dep)) throw new Error(`${name}: ${file} needs ${dep}, which is not in its file list`)
}

writeFileSync('cli/parts.json', JSON.stringify({ version, home: site.home, items, ts: typed, js: Object.fromEntries(files.map((file) => [file, toJs(file)])) }) + '\n')
console.log(`cli/parts.json: ${docs.length} components, ${files.length} files`)
