#!/usr/bin/env node
// Copies Pixel-System components into a project. It has no dependencies and never goes online:
// the components are in parts.json, which `npm run registry` writes from components/pixel.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, posix, relative, resolve, sep } from 'node:path'
import { parseArgs } from 'node:util'

const parts = JSON.parse(readFileSync(new URL('./parts.json', import.meta.url), 'utf8'))
const plain = !process.stdout.isTTY || process.env.NO_COLOR
const paint = (code) => (text) => (plain ? text : `\x1b[${code}m${text}\x1b[0m`)
const bold = paint(1), quiet = paint(2), green = paint(32), gold = paint(33), red = paint(31)
const say = (line = '') => console.log(line)
const record = '.pixel-system.json'
const all = 'all'

const help = `
${bold('pixel-system')} ${parts.version}  Pixel components for React, as code you own.

  npx pixel-system add button dialog   Add these, with the files they need
  npx pixel-system add --all           Add everything
  npx pixel-system update              Bring what you added up to date
  npx pixel-system list                Show every component

  --dir <folder>   Where the files go. Normally worked out from your @/ alias
  --js, --ts       JavaScript or TypeScript. Normally worked out from your project
  --overwrite      Also replace files you have changed
  --dry-run        Show what would happen and write nothing
`

/** Something the person can put right. Shown without a stack trace. */
class Problem extends Error {}

const read = (path) => { try { return readFileSync(path, 'utf8') } catch { return null } }
// Line endings do not count as a change: Git may rewrite them on Windows.
const print = (text) => createHash('sha256').update(text.replace(/\r\n/g, '\n')).digest('hex').slice(0, 16)

/** Reads the JSON of a tsconfig, which may have comments and trailing commas. */
function loose(text) {
  try {
    return JSON.parse(text.replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (_, string) => string ?? '').replace(/("(?:\\.|[^"\\])*")|,(?=\s*[}\]])/g, (_, string) => string ?? ''))
  } catch { return null }
}

/** The folder "@/" points at, or null when there is no such alias. */
function alias(root) {
  for (const name of ['tsconfig.json', 'tsconfig.app.json', 'jsconfig.json']) {
    const text = read(join(root, name)), options = text && loose(text)?.compilerOptions, to = options?.paths?.['@/*']?.[0]
    if (typeof to === 'string') return posix.join(options.baseUrl ?? '.', to.replace(/\*$/, '')).replace(/\/$/, '') || '.'
  }
  return null
}

function folder(root, asked) {
  if (asked) return asked
  for (const dir of ['components/pixel', 'src/components/pixel', 'app/components/pixel']) if (existsSync(join(root, dir, record))) return dir
  return posix.join(alias(root) ?? (existsSync(join(root, 'src')) ? 'src' : '.'), 'components/pixel')
}

function near(name) {
  const far = (a, b) => {
    let row = Array.from({ length: b.length + 1 }, (_, i) => i)
    for (let i = 1; i <= a.length; i++) row = row.reduce((next, _, j) => [...next, j ? Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) : i], [])
    return row[b.length]
  }
  const same = (item) => { let n = 0; while (n < name.length && item[n] === name[n]) n++; return n }
  const [best] = Object.keys(parts.items).map((item) => [item, item.includes(name) || name.includes(item) ? 1 : far(name, item)]).sort((a, b) => a[1] - b[1] || same(b[0]) - same(a[0]))
  return best[1] <= 2 ? best[0] : null
}

/** Button, "Button" and "app shell" all find their component. */
function tidy(name) {
  const slug = name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase().replace(/[\s_]+/g, '-')
  if (Object.hasOwn(parts.items, slug)) return slug
  const guess = near(slug)
  throw new Problem(`There is no component called "${name}".${guess ? ` Did you mean ${bold(guess)}?` : ''}\nSee them all with: npx pixel-system list`)
}

function list() {
  const wide = Math.max(...Object.keys(parts.items).map((name) => name.length)) + 2
  let group = ''
  for (const [name, item] of Object.entries(parts.items)) {
    if (item.group !== group) say(`\n${bold(group = item.group)}`)
    say(`  ${name.padEnd(wide)}${quiet(item.about)}`)
  }
  say(`\nAdd one with: npx pixel-system add ${Object.keys(parts.items)[0]}`)
}

function add(names, options, updating) {
  const root = process.cwd(), about = read(join(root, 'package.json'))
  if (about === null) throw new Problem('There is no package.json here. Run this in the folder of your React project.')
  const project = loose(about) ?? {}, uses = { ...project.peerDependencies, ...project.devDependencies, ...project.dependencies }
  const dir = folder(root, options.dir), home = resolve(root, dir)
  const before = loose(read(join(home, record)) ?? '') ?? { files: {}, names: [] }
  if (updating && !before.names.length) throw new Problem('Nothing to update yet. Add something first, such as: npx pixel-system add button')

  const kind = options.js ? 'js' : options.ts ? 'ts' : before.kind ?? (existsSync(join(root, 'tsconfig.json')) || uses.typescript ? 'ts' : 'js')
  if (before.kind && before.kind !== kind) throw new Problem(`${dir} already holds the ${before.kind === 'ts' ? 'TypeScript' : 'JavaScript'} files. Use another --dir, or leave out --${kind}.`)
  const wanted = updating ? before.names : names
  const whole = wanted.includes(all)
  // Updating skips a component that a newer version no longer has.
  const items = whole ? [] : wanted.filter((name) => Object.hasOwn(parts.items, name))
  // Everything already in the folder shares one stylesheet, so all of it moves to the same version together.
  const kept = before.names.includes(all) ? [] : before.names.filter((name) => Object.hasOwn(parts.items, name))
  const files = whole || before.names.includes(all) ? Object.keys(parts.ts) : [...new Set([...kept, ...items].flatMap((name) => parts.items[name].files))]
  const rename = (file) => (kind === 'ts' ? file : file.replace(/\.tsx$/, '.jsx').replace(/\.ts$/, '.js'))

  const done = { added: [], updated: [], same: [], yours: [] }, marks = { ...before.files }, writes = []
  for (const file of files.sort()) {
    const name = rename(file), text = parts[kind][file], now = read(join(home, name)), next = print(text)
    if (now === null) done.added.push(name)
    else if (print(now) === next) { done.same.push(name); marks[name] = next; continue }
    else if (options.overwrite || print(now) === before.files[name]) done.updated.push(name)
    else { done.yours.push(name); continue }
    marks[name] = next
    writes.push([name, text])
  }

  if (!options['dry-run']) {
    mkdirSync(home, { recursive: true })
    for (const [name, text] of writes) writeFileSync(join(home, name), text)
    const names = whole || before.names.includes(all) ? [all] : [...new Set([...kept, ...items])].sort()
    writeFileSync(join(home, record), JSON.stringify({ version: parts.version, kind, names, files: Object.fromEntries(Object.entries(marks).sort(([a], [b]) => (a < b ? -1 : 1))) }, null, 2) + '\n')
  }

  const shown = (relative(root, home) || '.').split(sep).join('/'), show = (mark, word, set) => { if (set.length) { say(`${mark} ${word} ${set.length} ${set.length === 1 ? 'file' : 'files'}`); say(quiet(`  ${set.length > 8 ? `${set.slice(0, 7).join(', ')} and ${set.length - 7} more` : set.join(', ')}`)) } }
  const trial = options['dry-run']
  say(`\n${bold(shown)}  ${quiet(kind === 'ts' ? 'TypeScript' : 'JavaScript')}`)
  show(green('+'), trial ? 'Would add' : 'Added', done.added)
  show(green('~'), trial ? 'Would update' : 'Updated', done.updated)
  if (!done.added.length && !done.updated.length && !done.yours.length) say(`${green('=')} Everything is up to date`)
  if (done.yours.length) {
    show(gold('!'), trial ? 'Would keep your version of' : 'Kept your version of', done.yours)
    say(`  You have changed ${done.yours.length === 1 ? 'it' : 'them'}. To take ours instead, commit your work and add --overwrite.`)
    if (done.yours.includes('pixel.css')) say(gold('  New components may look unstyled until pixel.css is brought up to date.'))
  }

  const major = Number(/\d+/.exec(uses.react ?? '')?.[0])
  if (!uses.react) say(`\n${gold('!')} React is not in package.json. These components need React 19.`)
  else if (major && major < 19) say(`\n${gold('!')} You have React ${major}. These components need React 19.`)

  if (!updating && !trial && done.added.includes('pixel.css')) {
    const base = alias(root), inside = base === null ? null : posix.relative(base, shown), from = inside === null || inside.startsWith('..') ? `./${shown}` : `@/${inside}`
    say(`\nOnce, near the root of your app:\n  import '${from}/pixel.css'`)
    const [first] = whole ? [] : items
    const code = first && parts.ts[parts.items[first].files[0]], part = code && /export function ([A-Z]\w*)/.exec(code)?.[1]
    if (whole) say(`\nThen anywhere:\n  import { Button } from '${from}'`)
    else if (part) say(`\nThen anywhere:\n  import { ${part} } from '${from}/${parts.items[first].files[0].replace(/\.tsx?$/, '')}'`)
    say(`\nFonts and dark mode: ${parts.home}/docs/installation`)
  }
  say()
}

try {
  let input
  try {
    input = parseArgs({ allowPositionals: true, options: { all: { type: 'boolean' }, dir: { type: 'string' }, js: { type: 'boolean' }, ts: { type: 'boolean' }, overwrite: { type: 'boolean' }, 'dry-run': { type: 'boolean' }, help: { type: 'boolean', short: 'h' }, version: { type: 'boolean', short: 'v' } } })
  } catch (error) { throw new Problem(`${error.message.split('. ')[0]}.\nSee the options with: npx pixel-system --help`) }
  const { values: options, positionals: [command, ...names] } = input
  if (options.version) say(parts.version)
  else if (options.help || !command || command === 'help') say(help)
  else if (options.js && options.ts) throw new Problem('Choose either --js or --ts.')
  else if (command === 'list') list()
  else if (command === 'update') {
    if (names.length || options.all) throw new Problem('update brings everything you added up to date. Leave out the names.')
    add([], options, true)
  } else if (command === 'add') {
    if (!names.length && !options.all) throw new Problem('Say which component, such as: npx pixel-system add button\nOr take everything with: npx pixel-system add --all')
    add(options.all ? [all] : names.map(tidy), options, false)
  } else throw new Problem(`"${command}" is not a command.${Object.hasOwn(parts.items, command) ? ` Did you mean: npx pixel-system add ${command}` : ' See: npx pixel-system --help'}`)
} catch (error) {
  if (!(error instanceof Problem) && !['EACCES', 'EPERM', 'ENOTDIR', 'EROFS', 'ENOSPC'].includes(error.code)) throw error
  console.error(`${red('x')} ${error.message}`)
  process.exitCode = 1
}
