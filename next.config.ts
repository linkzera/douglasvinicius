import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  allowedDevOrigins: ['http://127.0.0.1:3000'],
  async headers() {
    return [
      // Long immutable caching for framework runtime and versioned static assets
      {
        source: '/_next/static/:staticPath*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/_next/image/:imagePath*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // Common public assets (icons, manifest)
      {
        source: '/favicon-:faviconPath*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/site.webmanifest',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // HTML / SSR responses: short CDN TTL (s-maxage) and allow stale-while-revalidate
      {
        source: '/:anyPath*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=0, s-maxage=3600, stale-while-revalidate=59' },
        ],
      },
    ]
  },
}

export default nextConfig
