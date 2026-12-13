import type { Metadata } from 'next'
import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-fraunces',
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
  title: 'Douglas Vinicius | Engenheiro de Software Backend, Arquitetura, Cloud, IA e Full Stack',
  description:
    'Engenheiro de software backend especializado em Node.js, TypeScript, NestJS, arquitetura de software, AWS, DevOps e IA generativa, com trajetória em Full Stack e Blockchain.',
  robots: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
  authors: [{ name: 'Douglas Vinicius' }],
  alternates: {
    canonical: 'https://douglasvinicius.com/',
  },
  openGraph: {
    locale: 'pt_BR',
    alternateLocale: ['en_US', 'es_ES'],
    type: 'website',
    title: 'Douglas Vinicius | Engenheiro de Software Backend, Arquitetura, Cloud, IA e Full Stack',
    description:
      'Portfólio de Douglas Vinicius com foco em backend, arquitetura de software, Cloud/DevOps e IA generativa, com base em Node.js, TypeScript, NestJS, AWS, Full Stack e Blockchain.',
    url: 'https://douglasvinicius.com/',
    siteName: 'douglasvinicius',
    images: [
      {
        url: 'https://douglasvinicius.com/icon-512.png',
        alt: 'Identidade visual de Douglas Vinicius',
        width: 512,
        height: 512,
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Douglas Vinicius | Engenheiro de Software Backend, Arquitetura, Cloud, IA e Full Stack',
    description:
      'Portfólio de Douglas Vinicius com foco em backend, arquitetura de software, AWS, DevOps e IA generativa, com trajetória em Full Stack e Blockchain.',
    images: ['https://douglasvinicius.com/icon-512.png'],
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
    'theme-color': '#e07a5f',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': 'https://douglasvinicius.com/#profile',
      url: 'https://douglasvinicius.com/',
      name: 'Douglas Vinicius — Engenheiro de Software Backend, Arquitetura, Cloud & IA',
      inLanguage: 'pt-BR',
      description:
        'Portfólio de Douglas Vinicius com foco em desenvolvimento backend, arquitetura de software, Cloud/DevOps e IA generativa, com trajetória em Full Stack e Blockchain.',
      mainEntity: { '@id': 'https://douglasvinicius.com/#person' },
    },
    {
      '@type': 'Person',
      '@id': 'https://douglasvinicius.com/#person',
      name: 'Douglas Vinicius',
      alternateName: 'douglasvinicius',
      url: 'https://douglasvinicius.com/',
      image: 'https://douglasvinicius.com/icon-512.png',
      jobTitle: 'Engenheiro de Software Backend · Arquitetura, Cloud & IA',
      description:
        'Engenheiro de software backend especializado em Node.js, TypeScript, NestJS, arquitetura de software, AWS, DevOps e IA generativa, com trajetória em Full Stack e Blockchain.',
      email: 'mailto:douglasviniciusenator@gmail.com',
      sameAs: [
        'https://www.linkedin.com/in/douglasvinicius1/',
        'https://github.com/linkzera',
      ],
      knowsLanguage: ['pt-BR', 'en'],
      nationality: { '@type': 'Country', name: 'Brasil' },
      worksFor: {
        '@type': 'Organization',
        name: 'Maestro ABM',
        url: 'https://maestroabm.com/',
      },
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Universidade Estácio de Sá',
      },
      knowsAbout: [
        'Node.js',
        'TypeScript',
        'NestJS',
        'Arquitetura de Software',
        'DDD',
        'Clean Architecture',
        'Microservices',
        'AWS',
        'DevOps',
        'Docker',
        'Kubernetes',
        'IA Generativa',
        'Agentes de IA',
        'Golang',
        'PostgreSQL',
        'Redis',
        'MongoDB',
        'React',
        'Next.js',
        'Blockchain',
        'Solidity',
        'Integrações complexas',
      ],
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`scroll-smooth ${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="me" href="https://www.linkedin.com/in/douglasvinicius1/" />
        <link rel="me" href="https://github.com/linkzera" />
        <link
          rel="alternate"
          type="text/plain"
          hrefLang="pt-BR"
          href="https://douglasvinicius.com/llms.txt"
          title="LLMs.txt (Português)"
        />
        <link
          rel="alternate"
          type="text/plain"
          hrefLang="en"
          href="https://douglasvinicius.com/llms-en.txt"
          title="LLMs.txt (English)"
        />
        <link
          rel="alternate"
          type="text/plain"
          hrefLang="es"
          href="https://douglasvinicius.com/llms-es.txt"
          title="LLMs.txt (Español)"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-ink text-paper antialiased">
        {children}
      </body>
    </html>
  )
}
