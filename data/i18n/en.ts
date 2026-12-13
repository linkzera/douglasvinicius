import type { Dictionary } from './types'

/**
 * English dictionary — written to read naturally on a developer portfolio,
 * not as a machine-literal translation of the pt-BR copy.
 */
export const dicionarioEn: Dictionary = {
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
    profissao: 'Backend, Full Stack & Blockchain Developer',
    descricao:
      'Building APIs, web platforms and complex integrations with Node.js, TypeScript, NestJS, React, AWS — with a focus on performance, clean architecture and scalability.',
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
          'Software developer with solid backend, full stack, blockchain and team leadership experience. Consistent track record of high-impact deliveries — performance gains above ',
      },
      { texto: '40%', destaque: true },
      { texto: ' and cost reductions of over ' },
      { texto: '50%', destaque: true },
      {
        texto:
          '. Expertise in software architecture (DDD, TDD, Clean Architecture, Hexagonal, Event-Driven, microservices). Hands-on experience with complex integrations — CRMs, generative AI and payment gateways.',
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
    cargos: {
      maestro: 'Backend Developer',
      farmie: 'Full Stack Blockchain',
      interchains: 'Full Stack Blockchain',
      'game-dev': 'Full Stack · Game Dev',
    },
    statusAtual: 'Current',
    localizacao: 'Remote',
    pontos: {
      maestro: [
        'Scalable multi-tenant API',
        '+40% performance and -53% infra costs via DevOps',
        'Generative AI and autonomous agents for automation',
      ],
      farmie: [
        'Web/mobile dashboard for agribusiness',
        'Payment gateway and authentication integrated',
        'Smart contracts in Solidity/Hardhat (Polygon, Solana) with Vitest',
      ],
      interchains: [
        'Multi-framework frontend development',
        'REST APIs with JWT authentication and multiple databases',
        'Wallet and smart contract integrations for DeFi platforms',
      ],
      'game-dev': [
        'Game server with 500+ active users',
        'Custom game engine, leading a team of 4',
        'Web app and mobile application with integrated REST API',
        'Automation via Discord bots for the game server',
      ],
    },
    rotuloIntegracoes: 'Integrations',
    rotuloCrms: 'CRMs',
  },
  skills: {
    titulo: 'Technical Skills',
    grupos: {
      Linguagens: 'Languages',
      Frameworks: 'Frameworks',
      Blockchain: 'Blockchain',
      'DevOps & Cloud': 'DevOps & Cloud',
      'Banco de Dados': 'Databases',
      Outros: 'Others',
    },
  },
  projetos: {
    titulo: 'Projects',
    descricoes: {
      maestro:
        'B2B ABM platform with AI-driven sales automation. Multi-tenant NestJS API, AWS integrations and CRMs.',
      farmie:
        'Web3 platform for agribusiness. Full stack dashboard, Solidity smart contracts and Stripe integration.',
      tokenizeme:
        'Real-world asset tokenization. Web3 interfaces, Metamask integration and EVM smart contracts.',
      origem:
        'Platform for wines from Rio Grande do Sul with blockchain traceability, e-commerce and consumer experience.',
    },
  },
  educacao: {
    titulo: 'Education',
    curso: 'Associate Degree in Systems Analysis and Development',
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
