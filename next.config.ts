import type { NextConfig } from 'next'

// Deploy via GitHub Pages (export estático).
// Com domínio próprio (douglasvinicius.com) o site é servido na raiz e
// NEXT_PUBLIC_BASE_PATH fica vazio. Para servir em
// linkzera.github.io/douglasvinicius, defina NEXT_PUBLIC_BASE_PATH=/douglasvinicius.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  images: {
    // Sem o servidor Next.js, o image optimizer não funciona no export estático.
    unoptimized: true,
  },
  allowedDevOrigins: ['http://127.0.0.1:3000'],
}

export default nextConfig
