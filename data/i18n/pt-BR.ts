import type { Dictionary } from './types'

/**
 * Dicionário pt-BR — idioma padrão do site.
 * Os textos acompanham exatamente os datasets em data/home (contrato dos
 * testes em tests/*): rótulos de navegação, cargos, bullets, mensagens de
 * redirecionamento e títulos dos grupos de skills.
 */
export const dicionarioPtBr: Dictionary = {
  seo: {
    titulo: 'Douglas Vinicius | Engenheiro de Software Backend, Arquitetura, Cloud, IA e Full Stack',
  },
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
    profissao: 'Engenheiro de Software Backend · Arquitetura, Cloud & IA',
    descricao:
      'Projeto APIs multi-tenant, arquiteturas escaláveis em AWS e automações com IA generativa — unindo Node.js, TypeScript e NestJS a uma trajetória em Full Stack e Blockchain.',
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
          'Engenheiro de software focado em backend, arquitetura de sistemas, Cloud/DevOps e IA generativa, com histórico sólido em full stack, blockchain e liderança técnica. Entrego resultados mensuráveis em produção — mais de ',
      },
      { texto: '40%', destaque: true },
      { texto: ' de ganho de performance em APIs e redução superior a ' },
      { texto: '50%', destaque: true },
      {
        texto:
          ' em custos de infraestrutura na AWS. Aplico DDD, Clean Architecture, Hexagonal, Event-Driven, TDD e microsserviços em integrações críticas com CRMs, agentes autônomos de IA e gateways de pagamento.',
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
    empresas: {
      maestro: 'Maestro ABM',
      farmie: 'Farmie',
      interchains: 'Interchains',
      'game-dev': 'Projeto Confidencial',
    },
    cargos: {
      maestro: 'Desenvolvedor Backend',
      farmie: 'Full Stack Blockchain',
      interchains: 'Full Stack Blockchain',
      'game-dev': 'Full Stack · Game Dev',
    },
    periodos: {
      maestro: 'Jun/2023 – Atual',
      farmie: 'Jan/2023 – Jun/2023',
      interchains: 'Nov/2021 – Jan/2023',
      'game-dev': 'Jun/2019 – Jun/2021',
    },
    statusAtual: 'Atual',
    localizacao: 'Remoto',
    pontos: {
      maestro: [
        'Arquitetura e evolução de API multi-tenant em NestJS e TypeScript sustentando plataforma SaaS B2B de Account-Based Marketing.',
        'Ganho de +40% na performance da API e redução de 53% nos custos de infraestrutura por meio de otimizações de arquitetura, AWS e pipelines DevOps.',
        'Desenvolvimento de fluxos com IA generativa (OpenAI) e agentes autônomos para automação comercial, recomendações inteligentes e analytics.',
        'Orquestração de integrações críticas com serviços AWS (EC2, S3, SQS, SES, CodeBuild, CodePipeline), Stripe e mais de 12 CRMs e ERPs.',
      ],
      farmie: [
        'Desenvolvimento ponta a ponta de plataforma web e mobile para o agronegócio com Next.js no frontend e API em Fastify com PostgreSQL.',
        'Integração de pagamentos com Stripe, autenticação via Firebase e cobertura de testes automatizados com Vitest.',
        'Construção e testes de smart contracts em Solidity/Hardhat com integração Web3 nas redes Polygon e Solana.',
      ],
      interchains: [
        'Criação e manutenção de aplicações web em React, Next.js e Angular com React Query, TailwindCSS, Chakra UI e Prisma.',
        'Desenvolvimento de APIs REST em Node.js (Express e Fastify) com autenticação JWT, Firebase, PostgreSQL e MySQL.',
        'Integração de carteiras cripto (Metamask, Phantom) e contratos inteligentes em Solidity para plataformas DeFi e tokenização.',
      ],
      'game-dev': [
        'Liderança técnica de equipe de 4 desenvolvedores na criação de engine customizada e sistemas auxiliares, com atuação direta com clientes.',
        'Operação de servidor de jogos em produção atendendo mais de 500 usuários ativos com foco em estabilidade e performance.',
        'Desenvolvimento de aplicação web (React), app mobile (React Native) e backend REST em Node.js com MySQL.',
        'Criação de bots no Discord para automação de moderação, suporte e rotinas operacionais do servidor.',
      ],
    },
    rotuloIntegracoes: 'Integrações',
    rotuloCrms: 'CRMs',
  },
  skills: {
    titulo: 'Habilidades Técnicas',
    grupos: {
      'Backend & Arquitetura': 'Backend & Arquitetura',
      Linguagens: 'Linguagens',
      'DevOps & Cloud': 'DevOps & Cloud',
      'Dados & IA': 'Dados & IA',
      'Frontend & Mobile': 'Frontend & Mobile',
      'Blockchain & Web3': 'Blockchain & Web3',
    },
  },
  projetos: {
    titulo: 'Projetos',
    descricoes: {
      maestro:
        'Plataforma SaaS B2B de Account-Based Marketing com automação comercial por IA. Arquitetei APIs multi-tenant em NestJS, integrações com AWS e 12+ CRMs, alcançando +40% de performance e -53% em custos de nuvem.',
      'salinha-p2p':
        'Aplicativo desktop multiplataforma (Windows, Linux e macOS) com comunicação peer-to-peer e pipeline de releases públicos com auto-atualização integrada.',
      'caarlos0-timer':
        'Contribuição open source mergeada no utilitário CLI em Go de Carlos Becker, adicionando a exibição do horário estimado de término durante a contagem regressiva no terminal.',
      farmie:
        'Plataforma full stack e Web3 para o agronegócio construída ponta a ponta com Next.js, Fastify, PostgreSQL, pagamentos via Stripe e smart contracts em Solidity nas redes Polygon e Solana.',
      tokenizeme:
        'Plataforma de tokenização de ativos reais (RWA). Desenvolvimento de interfaces Web3, integração com carteiras Metamask e interação com smart contracts em redes EVM.',
      origem:
        'Plataforma de vinhos gaúchos combinando rastreabilidade em blockchain, e-commerce e jornada digital de autenticidade para o consumidor final.',
    },
    tags: {
      'IA Generativa': 'IA Generativa',
      Multiplataforma: 'Multiplataforma',
    },
    placeholderLogo: 'Placeholder de',
  },
  educacao: {
    titulo: 'Educação',
    curso: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    estacioPeriodo: 'Nov/2021 – Abr/2024',
    aluraCurso: 'Formação em Desenvolvimento Web & Software',
    aluraPeriodo: 'Out/2021 – Out/2022',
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
