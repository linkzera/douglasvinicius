import type { Dictionary } from './types'

/**
 * English dictionary — written to read naturally on a developer portfolio,
 * not as a machine-literal translation of the pt-BR copy.
 */
export const dicionarioEn: Dictionary = {
  seo: {
    titulo: 'Douglas Vinicius | Backend Software Engineer, Architecture, Cloud, AI & Full Stack',
  },
  idioma: {
    grupo: 'Language',
    trocarPara: {
      'pt-BR': 'Switch language to Portuguese',
      en: 'Switch language to English',
      es: 'Switch language to Spanish',
    },
  },
  nav: {
    rotulo: 'Main navigation',
    itens: {
      sobre: 'About',
      experiencia: 'Experience',
      skills: 'Skills',
      projetos: 'Projects',
      educacao: 'Education',
    },
    contato: 'Contact',
    menu: 'Menu',
  },
  hero: {
    profissao: 'Backend Software Engineer · Architecture, Cloud & AI',
    descricao:
      'Designing multi-tenant APIs, scalable AWS architectures, and generative AI workflows — pairing Node.js, TypeScript, and NestJS with a Full Stack and Blockchain background.',
    ctaEmail: 'Email',
    ctaLinkedin: 'LinkedIn',
    ctaGithub: 'GitHub',
    localizacao: 'Remote · Brazil',
    idiomas: 'Portuguese · English',
    anosExperiencia: 'years of experience',
  },
  sobre: {
    titulo: 'About',
    paragrafo: [
      {
        texto:
          'Software engineer focused on backend systems, software architecture, Cloud/DevOps, and generative AI, backed by hands-on experience in full stack, blockchain, and tech leadership. I deliver measurable production impact — over ',
      },
      { texto: '40%', destaque: true },
      { texto: ' faster API performance and more than ' },
      { texto: '50%', destaque: true },
      {
        texto:
          ' reduction in AWS infrastructure costs. I apply DDD, Clean Architecture, Hexagonal, Event-Driven, TDD, and microservices to complex integrations across CRMs, autonomous AI agents, and payment gateways.',
      },
    ],
    fatos: {
      localizacao: 'Remote · Brazil',
      idiomas: 'Portuguese · English',
      openSource: 'Open Source',
    },
  },
  experiencia: {
    titulo: 'Experience',
    empresas: {
      maestro: 'Maestro ABM',
      farmie: 'Farmie',
      interchains: 'Interchains',
      'game-dev': 'Confidential Project',
    },
    cargos: {
      maestro: 'Backend Developer',
      farmie: 'Full Stack Blockchain',
      interchains: 'Full Stack Blockchain',
      'game-dev': 'Full Stack · Game Dev',
    },
    periodos: {
      maestro: 'Jun/2023 – Present',
      farmie: 'Jan/2023 – Jun/2023',
      interchains: 'Nov/2021 – Jan/2023',
      'game-dev': 'Jun/2019 – Jun/2021',
    },
    statusAtual: 'Current',
    localizacao: 'Remote',
    pontos: {
      maestro: [
        'Architected and evolved a multi-tenant NestJS & TypeScript API powering a B2B Account-Based Marketing SaaS platform.',
        'Delivered +40% API performance gains and cut infrastructure costs by 53% through architecture, AWS, and DevOps pipeline optimizations.',
        'Built generative AI workflows (OpenAI) and autonomous agents for sales automation, smart recommendations, and analytics.',
        'Engineered mission-critical integrations across AWS (EC2, S3, SQS, SES, CodeBuild, CodePipeline), Stripe, and 12+ CRMs and ERPs.',
      ],
      farmie: [
        'Built an end-to-end web and mobile agribusiness platform using Next.js on the frontend and a Fastify + PostgreSQL backend.',
        'Integrated Stripe payment flows, Firebase authentication, and automated test suites with Vitest.',
        'Developed and tested Solidity/Hardhat smart contracts with Web3 wallet integrations across Polygon and Solana.',
      ],
      interchains: [
        'Built and maintained web applications in React, Next.js, and Angular using React Query, TailwindCSS, Chakra UI, and Prisma.',
        'Developed Node.js REST APIs (Express and Fastify) backed by JWT authentication, Firebase, PostgreSQL, and MySQL.',
        'Integrated crypto wallets (Metamask, Phantom) and Solidity smart contracts for DeFi and tokenization platforms.',
      ],
      'game-dev': [
        'Led a 4-person engineering team building a custom game engine and companion systems while interfacing directly with clients.',
        'Operated a production game server supporting 500+ active users with a focus on reliability and low latency.',
        'Built a React web app, React Native mobile app, and Node.js + MySQL REST API powering the ecosystem.',
        'Automated server operations, moderation, and player workflows using custom Discord bots.',
      ],
    },
    rotuloIntegracoes: 'Integrations',
    rotuloCrms: 'CRMs',
  },
  skills: {
    titulo: 'Technical Skills',
    grupos: {
      'Backend & Arquitetura': 'Backend & Architecture',
      Linguagens: 'Languages',
      'DevOps & Cloud': 'DevOps & Cloud',
      'Dados & IA': 'Data & AI',
      'Frontend & Mobile': 'Frontend & Mobile',
      'Blockchain & Web3': 'Blockchain & Web3',
    },
  },
  projetos: {
    titulo: 'Projects',
    descricoes: {
      maestro:
        'B2B Account-Based Marketing SaaS platform with AI-powered sales automation. Architected multi-tenant NestJS APIs, AWS workflows, and 12+ CRM integrations, achieving +40% performance and -53% cloud costs.',
      'salinha-p2p':
        'Cross-platform desktop application (Windows, Linux, and macOS) featuring peer-to-peer communication and an automated public release pipeline with auto-updates.',
      'caarlos0-timer':
        'Merged open-source contribution to Carlos Becker’s Go CLI timer utility, adding estimated end-time display to the live terminal countdown.',
      farmie:
        'End-to-end full stack and Web3 agribusiness platform built with Next.js, Fastify, PostgreSQL, Stripe payments, and Solidity smart contracts on Polygon and Solana.',
      tokenizeme:
        'Real-world asset (RWA) tokenization platform. Built Web3 interfaces, Metamask wallet flows, and EVM smart contract integrations.',
      origem:
        'Rio Grande do Sul wine platform combining blockchain traceability, e-commerce, and a digital authenticity experience for consumers.',
    },
    tags: {
      'IA Generativa': 'Generative AI',
      Multiplataforma: 'Cross-Platform',
    },
    placeholderLogo: 'Placeholder for',
  },
  educacao: {
    titulo: 'Education',
    curso: 'Associate Degree in Systems Analysis and Development',
    estacioPeriodo: 'Nov/2021 – Apr/2024',
    aluraCurso: 'Web & Software Development Program',
    aluraPeriodo: 'Oct/2021 – Oct/2022',
    concluido: 'Completed',
    certificado: 'Certificate',
  },
  rodape: {
    labelsContato: {
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
    mensagensRedirect: {
      email: 'Opening your email client',
      linkedin: 'Opening LinkedIn',
      github: 'Opening GitHub',
    },
    menu: 'Menu',
    abrirMenu: 'Open menu',
    toastTexto: 'Opening external link…',
    toastBotao: 'Continue',
    voltarAoTopo: 'Back to top',
  },
}
