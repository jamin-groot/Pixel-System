// Fails when a gap, padding or margin is off the spacing scale. 1px and 2px are for optical nudges.
import { readFileSync } from 'node:fs'
const scale = new Set([0, 1, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96])
const bad = []
for (const file of ['components/pixel/pixel.css', 'app/site.css', 'app/example/example.css']) {
  const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g))
    for (const [text, , value] of body.matchAll(/(?<![\w-])((?:padding|margin|gap|row-gap|column-gap)(?:-[a-z-]+)?):\s*([^;]+)/g))
      if ([...value.matchAll(/(\d+(?:\.\d+)?)px/g)].some(([, n]) => !scale.has(+n))) bad.push(`${file}: ${selector.trim()} { ${text} }`)
}
if (bad.length) { console.error(`Off the spacing scale:\n${bad.join('\n')}`); process.exit(1) }
console.log('Spacing is on the scale')
