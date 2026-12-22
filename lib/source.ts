import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const demoSource = (name: string) => readFileSync(join(process.cwd(), 'demos', `${name}.tsx`), 'utf8')
export const pixelSource = (file: string) => readFileSync(join(process.cwd(), 'components', 'pixel', file), 'utf8')
