import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import AnalyticsLoader from './components/AnalyticsLoader'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-jb-mono',
  display: 'swap',
  preload: true,
})

export const metadata: Metadata = {
  title: 'Douglas Vinicius | Desenvolvedor Backend, Full Stack, Node.js, NestJS e Blockchain',
  description:
    'Douglas Vinicius é desenvolvedor backend, full stack e blockchain com experiência em Node.js, TypeScript, NestJS, React, AWS, arquitetura de software e integrações complexas.',
  robots: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
  authors: [{ name: 'Douglas Vinicius' }],
  alternates: {
    canonical: 'https://douglasvinicius.vercel.app/',
  },
  openGraph: {
    locale: 'pt_BR',
    type: 'website',
    title: 'Douglas Vinicius | Desenvolvedor Backend, Full Stack, Node.js, NestJS e Blockchain',
    description:
      'Portfólio de Douglas Vinicius com foco em backend, full stack, blockchain, Node.js, TypeScript, NestJS, AWS, arquitetura de software e integrações complexas.',
    url: 'https://douglasvinicius.vercel.app/',
    siteName: 'douglasvinicius',
    images: [
      {
        url: 'https://douglasvinicius.vercel.app/icon-512.png',
        alt: 'Identidade visual de Douglas Vinicius',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Douglas Vinicius | Desenvolvedor Backend, Full Stack, Node.js, NestJS e Blockchain',
    description:
      'Portfólio de Douglas Vinicius com foco em backend, full stack, blockchain, arquitetura de software e integrações complexas.',
    images: ['https://douglasvinicius.vercel.app/icon-512.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  manifest: '/site.webmanifest',
  other: {
    'theme-color': '#818cf8',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'douglasvinicius',
      url: 'https://douglasvinicius.vercel.app/',
      inLanguage: 'pt-BR',
      description:
        'Portfólio de Douglas Vinicius com foco em desenvolvimento backend, full stack, blockchain, arquitetura de software e integrações complexas.',
    },
    {
      '@type': 'Person',
      name: 'Douglas Vinicius',
      alternateName: 'douglasvinicius',
      url: 'https://douglasvinicius.vercel.app/',
      image: 'https://douglasvinicius.vercel.app/icon-512.png',
      jobTitle: 'Desenvolvedor Backend, Full Stack e Blockchain',
      description:
        'Desenvolvedor de software especializado em Node.js, TypeScript, NestJS, React, AWS, arquitetura de software e integrações complexas.',
      email: 'mailto:douglasviniciusenator@gmail.com',
      sameAs: [
        'https://www.linkedin.com/in/douglasvinicius1/',
        'https://github.com/linkzera',
      ],
      knowsAbout: [
        'Node.js',
        'TypeScript',
        'NestJS',
        'React',
        'Next.js',
        'AWS',
        'PostgreSQL',
        'MongoDB',
        'Blockchain',
        'Solidity',
        'Arquitetura de Software',
        'Integrações complexas',
      ],
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br" className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preload" as="image" href="/icon-512.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-gray-950 text-gray-100 antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
