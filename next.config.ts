import type { NextConfig } from 'next'

// A fully static site: `npm run build` writes plain files to out/, ready for any host.
const config: NextConfig = { output: 'export', trailingSlash: false, devIndicators: false, turbopack: { root: __dirname } }
export default config
