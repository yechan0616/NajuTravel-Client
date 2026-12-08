import path from 'node:path'
import { fileURLToPath } from 'node:url'

import type { NextConfig } from 'next'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  agentRules: false,
  transpilePackages: ['@naju/api-types', '@naju/theme'],
  compiler: { emotion: true },
  turbopack: {
    root: path.resolve(dirname, '../..'),
  },
}

export default nextConfig
