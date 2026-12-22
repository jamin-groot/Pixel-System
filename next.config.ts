import type { NextConfig } from 'next'

const dev = process.env.NODE_ENV === 'development'
// A fully static site: `npm run build` writes plain files to out/, ready for any host.
// Files ending in .dev.tsx and .dev.ts exist only while `npm run dev` runs and are never built.
const config: NextConfig = { output: dev ? undefined : 'export', pageExtensions: dev ? ['dev.tsx', 'dev.ts', 'tsx', 'ts'] : ['tsx', 'ts'], trailingSlash: false, devIndicators: false, turbopack: { root: __dirname } }
export default config
