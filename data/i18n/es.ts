import type { Dictionary } from './types'

/**
 * Diccionario en español neutro LATAM — redacción natural para un portafolio
 * de desarrollador, no traducción literal del pt-BR.
 */
export const dicionarioEs: Dictionary = {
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
    profissao: 'Desarrollador Backend, Full Stack y Blockchain',
    descricao:
      'Construyendo APIs, plataformas web e integraciones complejas con Node.js, TypeScript, NestJS, React, AWS — con foco en performance, arquitectura limpia y escalabilidad.',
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
          'Desarrollador de software con sólida experiencia en backend, full stack, blockchain y liderazgo de equipos. Historial consistente de entregas de alto impacto — mejoras de performance superiores al ',
      },
      { texto: '40%', destaque: true },
      { texto: ' y reducción de costos de más del ' },
      { texto: '50%', destaque: true },
      {
        texto:
          '. Especialista en arquitectura de software (DDD, TDD, Clean Architecture, Hexagonal, Event-Driven, microservicios). Amplia experiencia con integraciones complejas — CRMs, IA generativa y pasarelas de pago.',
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
    cargos: {
      maestro: 'Desarrollador Backend',
      farmie: 'Full Stack Blockchain',
      interchains: 'Full Stack Blockchain',
      'game-dev': 'Full Stack · Game Dev',
    },
    statusAtual: 'Actual',
    localizacao: 'Remoto',
    pontos: {
      maestro: [
        'API multi-tenant escalable',
        '+40% de performance y -53% de costos de infra vía DevOps',
        'IA generativa y agentes autónomos para automatización',
      ],
      farmie: [
        'Dashboard web/mobile para agroindustria',
        'Pasarela de pagos y autenticación integradas',
        'Smart contracts en Solidity/Hardhat (Polygon, Solana) con Vitest',
      ],
      interchains: [
        'Desarrollo frontend multi-framework',
        'APIs REST con autenticación JWT y múltiples bases de datos',
        'Integración de wallets y smart contracts para plataformas DeFi',
      ],
      'game-dev': [
        'Servidor de juegos con más de 500 usuarios activos',
        'Motor de juego personalizado, liderando un equipo de 4 personas',
        'Web app y aplicación móvil con API REST integrada',
        'Automatizaciones con bots en Discord para el servidor del juego',
      ],
    },
    rotuloIntegracoes: 'Integraciones',
    rotuloCrms: 'CRMs',
  },
  skills: {
    titulo: 'Habilidades Técnicas',
    grupos: {
      Linguagens: 'Lenguajes',
      Frameworks: 'Frameworks',
      Blockchain: 'Blockchain',
      'DevOps & Cloud': 'DevOps & Cloud',
      'Banco de Dados': 'Bases de datos',
      Outros: 'Otros',
    },
  },
  projetos: {
    titulo: 'Proyectos',
    descricoes: {
      maestro:
        'Plataforma ABM B2B con automatización de ventas por IA. API multi-tenant en NestJS, integraciones AWS y CRMs.',
      farmie:
        'Plataforma Web3 para agroindustria. Dashboard full stack, smart contracts en Solidity e integración con Stripe.',
      tokenizeme:
        'Tokenización de activos reales. Interfaces Web3, integración con Metamask y smart contracts EVM.',
      origem:
        'Plataforma de vinos de Rio Grande do Sul con trazabilidad blockchain, e-commerce y experiencia para el consumidor.',
    },
  },
  educacao: {
    titulo: 'Educación',
    curso: 'Técnico Superior en Análisis y Desarrollo de Sistemas',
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
