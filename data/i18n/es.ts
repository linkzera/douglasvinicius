import type { Dictionary } from './types'

/**
 * Diccionario en español neutro LATAM — redacción natural para un portafolio
 * de desarrollador, no traducción literal del pt-BR.
 */
export const dicionarioEs: Dictionary = {
  seo: {
    titulo: 'Douglas Vinicius | Ingeniero de Software Backend, Arquitectura, Cloud, IA y Full Stack',
  },
  idioma: {
    grupo: 'Idioma',
    trocarPara: {
      'pt-BR': 'Cambiar idioma al portugués',
      en: 'Cambiar idioma al inglés',
      es: 'Cambiar idioma al español',
    },
  },
  nav: {
    rotulo: 'Navegación principal',
    itens: {
      sobre: 'Sobre mí',
      experiencia: 'Experiencia',
      skills: 'Habilidades',
      projetos: 'Proyectos',
      educacao: 'Educación',
    },
    contato: 'Contacto',
    menu: 'Menú',
  },
  hero: {
    profissao: 'Ingeniero de Software Backend · Arquitectura, Cloud e IA',
    descricao:
      'Diseño APIs multi-tenant, arquitecturas escalables en AWS y automatizaciones con IA generativa — combinando Node.js, TypeScript y NestJS con trayectoria en Full Stack y Blockchain.',
    ctaEmail: 'Correo electrónico',
    ctaLinkedin: 'LinkedIn',
    ctaGithub: 'GitHub',
    localizacao: 'Remoto · Brasil',
    idiomas: 'Portugués · Inglés',
    anosExperiencia: 'años de experiencia',
  },
  sobre: {
    titulo: 'Sobre mí',
    paragrafo: [
      {
        texto:
          'Ingeniero de software enfocado en backend, arquitectura de sistemas, Cloud/DevOps e IA generativa, con sólida trayectoria en full stack, blockchain y liderazgo técnico. Entrego impacto medible en producción — más de ',
      },
      { texto: '40%', destaque: true },
      { texto: ' de mejora en rendimiento de APIs y reducción superior al ' },
      { texto: '50%', destaque: true },
      {
        texto:
          ' en costos de infraestructura en AWS. Aplico DDD, Clean Architecture, Hexagonal, Event-Driven, TDD y microservicios en integraciones complejas con CRMs, agentes autónomos de IA y pasarelas de pago.',
      },
    ],
    fatos: {
      localizacao: 'Remoto · Brasil',
      idiomas: 'Portugués · Inglés',
      openSource: 'Código abierto',
    },
  },
  experiencia: {
    titulo: 'Experiencia',
    empresas: {
      maestro: 'Maestro ABM',
      farmie: 'Farmie',
      interchains: 'Interchains',
      'game-dev': 'Proyecto Confidencial',
    },
    cargos: {
      maestro: 'Desarrollador Backend',
      farmie: 'Full Stack Blockchain',
      interchains: 'Full Stack Blockchain',
      'game-dev': 'Full Stack · Game Dev',
    },
    periodos: {
      maestro: 'Jun/2023 – Actual',
      farmie: 'Ene/2023 – Jun/2023',
      interchains: 'Nov/2021 – Ene/2023',
      'game-dev': 'Jun/2019 – Jun/2021',
    },
    statusAtual: 'Actual',
    localizacao: 'Remoto',
    pontos: {
      maestro: [
        'Arquitectura y evolución de una API multi-tenant en NestJS y TypeScript para una plataforma SaaS B2B de Account-Based Marketing.',
        'Mejora del +40% en el rendimiento de la API y reducción del 53% en costos de infraestructura mediante optimizaciones de arquitectura, AWS y DevOps.',
        'Implementación de flujos con IA generativa (OpenAI) y agentes autónomos para automatización comercial, recomendaciones inteligentes y analítica.',
        'Orquestación de integraciones críticas con AWS (EC2, S3, SQS, SES, CodeBuild, CodePipeline), Stripe y más de 12 CRMs y ERPs.',
      ],
      farmie: [
        'Desarrollo de extremo a extremo de una plataforma web y móvil para agroindustria con Next.js en frontend y API en Fastify con PostgreSQL.',
        'Integración de pagos con Stripe, autenticación con Firebase y pruebas automatizadas con Vitest.',
        'Construcción y pruebas de smart contracts en Solidity/Hardhat con integración Web3 en las redes Polygon y Solana.',
      ],
      interchains: [
        'Creación y mantenimiento de aplicaciones web en React, Next.js y Angular usando React Query, TailwindCSS, Chakra UI y Prisma.',
        'Desarrollo de APIs REST en Node.js (Express y Fastify) con autenticación JWT, Firebase, PostgreSQL y MySQL.',
        'Integración de billeteras cripto (Metamask, Phantom) y contratos inteligentes en Solidity para plataformas DeFi y tokenización.',
      ],
      'game-dev': [
        'Liderazgo técnico de un equipo de 4 personas en el desarrollo de un motor de juego personalizado y sistemas auxiliares, en contacto directo con clientes.',
        'Operación de un servidor de juegos en producción con más de 500 usuarios activos, priorizando estabilidad y rendimiento.',
        'Desarrollo de aplicación web (React), app móvil (React Native) y backend REST en Node.js con MySQL.',
        'Automatización de operaciones y moderación del servidor mediante bots personalizados en Discord.',
      ],
    },
    rotuloIntegracoes: 'Integraciones',
    rotuloCrms: 'CRMs',
  },
  skills: {
    titulo: 'Habilidades Técnicas',
    grupos: {
      'Backend & Arquitetura': 'Backend y Arquitectura',
      Linguagens: 'Lenguajes',
      'DevOps & Cloud': 'DevOps & Cloud',
      'Dados & IA': 'Datos e IA',
      'Frontend & Mobile': 'Frontend y Mobile',
      'Blockchain & Web3': 'Blockchain y Web3',
    },
  },
  projetos: {
    titulo: 'Proyectos',
    descricoes: {
      maestro:
        'Plataforma SaaS B2B de Account-Based Marketing con automatización comercial por IA. Diseñé APIs multi-tenant en NestJS, integraciones con AWS y más de 12 CRMs, logrando +40% de rendimiento y -53% en costos cloud.',
      'salinha-p2p':
        'Aplicación de escritorio multiplataforma (Windows, Linux y macOS) con comunicación peer-to-peer y pipeline de lanzamientos públicos con autoactualización.',
      'caarlos0-timer':
        'Contribución open source integrada en la herramienta CLI en Go de Carlos Becker, añadiendo la visualización de la hora estimada de finalización en el temporizador.',
      farmie:
        'Plataforma full stack y Web3 para agroindustria desarrollada de extremo a extremo con Next.js, Fastify, PostgreSQL, pagos con Stripe y smart contracts en Solidity sobre Polygon y Solana.',
      tokenizeme:
        'Plataforma de tokenización de activos reales (RWA). Desarrollo de interfaces Web3, integración con Metamask e interacción con smart contracts en redes EVM.',
      origem:
        'Plataforma de vinos de Rio Grande do Sul que combina trazabilidad blockchain, e-commerce y experiencia digital de autenticidad para el consumidor.',
    },
    tags: {
      'IA Generativa': 'IA Generativa',
      Multiplataforma: 'Multiplataforma',
    },
    placeholderLogo: 'Marcador de',
  },
  educacao: {
    titulo: 'Educación',
    curso: 'Técnico Superior en Análisis y Desarrollo de Sistemas',
    estacioPeriodo: 'Nov/2021 – Abr/2024',
    aluraCurso: 'Formación en Desarrollo Web y Software',
    aluraPeriodo: 'Oct/2021 – Oct/2022',
    concluido: 'Finalizado',
    certificado: 'Certificado',
  },
  rodape: {
    labelsContato: {
      email: 'Correo electrónico',
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
    mensagensRedirect: {
      email: 'Abriendo el cliente de correo',
      linkedin: 'Abriendo LinkedIn',
      github: 'Abriendo GitHub',
    },
    menu: 'Menú',
    abrirMenu: 'Abrir menú',
    toastTexto: 'Abriendo enlace externo…',
    toastBotao: 'Continuar',
    voltarAoTopo: 'Volver arriba',
  },
}
