import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Most screens are signed-in client apps; only segments that export `instant` are validated.
  experimental: { instantInsights: { validationLevel: 'manual-warning' } },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default createNextIntlPlugin()(nextConfig)
