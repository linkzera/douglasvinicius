import type { Dictionary } from './types'

/**
 * Dicionário pt-BR — idioma padrão do site.
 * Os textos acompanham exatamente os datasets em data/home (contrato dos
 * testes em tests/*): rótulos de navegação, cargos, bullets, mensagens de
 * redirecionamento e títulos dos grupos de skills.
 */
export const dicionarioPtBr: Dictionary = {
  idioma: {
    grupo: 'Idioma',
    trocarPara: {
      'pt-BR': 'Trocar idioma para português',
      en: 'Trocar idioma para inglês',
      es: 'Trocar idioma para espanhol',
    },
  },
  nav: {
    rotulo: 'Navegação principal',
    itens: {
      sobre: 'Sobre',
      experiencia: 'Experiência',
      skills: 'Skills',
      projetos: 'Projetos',
      educacao: 'Educação',
    },
    contato: 'Contato',
    menu: 'Menu',
  },
  hero: {
    profissao: 'Desenvolvedor Backend, Full Stack & Blockchain',
    descricao:
      'Construindo APIs, plataformas web e integrações complexas com Node.js, TypeScript, NestJS, React, AWS — com foco em performance, arquitetura limpa e escalabilidade.',
    ctaEmail: 'E-mail',
    ctaLinkedin: 'LinkedIn',
    ctaGithub: 'GitHub',
    localizacao: 'Remoto · Brasil',
    idiomas: 'Português · Inglês',
    anosExperiencia: 'anos de experiência',
  },
  sobre: {
    titulo: 'Sobre',
    paragrafo: [
      {
        texto:
          'Desenvolvedor de software com sólida experiência em backend, full stack, blockchain e liderança de equipes. Histórico consistente de entregas de alto impacto — ganhos de performance superiores a ',
      },
      { texto: '40%', destaque: true },
      { texto: ' e redução de custos em mais de ' },
      { texto: '50%', destaque: true },
      {
        texto:
          '. Expertise em arquitetura de software (DDD, TDD, Clean Architecture, Hexagonal, Event-Driven, microserviços). Ampla vivência com integrações complexas — CRMs, IA generativa e gateways de pagamento.',
      },
    ],
    fatos: {
      localizacao: 'Remoto · Brasil',
      idiomas: 'Português · Inglês',
      openSource: 'Open Source',
    },
  },
  experiencia: {
    titulo: 'Experiência',
    cargos: {
      maestro: 'Desenvolvedor Backend',
      farmie: 'Full Stack Blockchain',
      interchains: 'Full Stack Blockchain',
      'game-dev': 'Full Stack · Game Dev',
    },
    statusAtual: 'Atual',
    localizacao: 'Remoto',
    pontos: {
      maestro: [
        'API multi-tenant escalável',
        'Performance +40% e custos de infra -53% via DevOps',
        'IA generativa e agentes autônomos para automação',
      ],
      farmie: [
        'Dashboard web/mobile para agronegócio',
        'Gateway de pagamento e autenticação integrados',
        'Smart contracts em Solidity/Hardhat (Polygon, Solana) com Vitest',
      ],
      interchains: [
        'Desenvolvimento frontend multi-framework',
        'APIs REST com autenticação JWT e múltiplos bancos',
        'Integração de carteiras e smart contracts para plataformas DeFi',
      ],
      'game-dev': [
        'Servidor de jogos com 500+ usuários ativos',
        'Engine de jogo customizada, liderando equipe de 4 pessoas',
        'Web app e aplicativo mobile com API REST integrada',
        'Automações via bots no Discord para o servidor do jogo',
      ],
    },
    rotuloIntegracoes: 'Integrações',
    rotuloCrms: 'CRMs',
  },
  skills: {
    titulo: 'Habilidades Técnicas',
    grupos: {
      Linguagens: 'Linguagens',
      Frameworks: 'Frameworks',
      Blockchain: 'Blockchain',
      'DevOps & Cloud': 'DevOps & Cloud',
      'Banco de Dados': 'Banco de Dados',
      Outros: 'Outros',
    },
  },
  projetos: {
    titulo: 'Projetos',
    descricoes: {
      maestro:
        'Plataforma ABM B2B com automação de vendas por IA. API multi-tenant em NestJS, integrações AWS e CRMs.',
      farmie:
        'Plataforma Web3 para agronegócio. Dashboard full stack, smart contracts em Solidity e integração Stripe.',
      tokenizeme:
        'Tokenização de ativos reais. Interfaces Web3, integração com Metamask e smart contracts EVM.',
      origem:
        'Plataforma de vinhos gaúchos com rastreabilidade blockchain, e-commerce e experiência para o consumidor.',
    },
  },
  educacao: {
    titulo: 'Educação',
    curso: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    concluido: 'Concluído',
    certificado: 'Certificado',
  },
  rodape: {
    labelsContato: {
      email: 'E-mail',
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
    mensagensRedirect: {
      email: 'Abrindo o cliente de e-mail',
      linkedin: 'Abrindo o LinkedIn',
      github: 'Abrindo o GitHub',
    },
    menu: 'Menu',
    abrirMenu: 'Abrir menu',
    toastTexto: 'Abrindo link externo…',
    toastBotao: 'Continuar',
    voltarAoTopo: 'Voltar ao topo',
  },
}
