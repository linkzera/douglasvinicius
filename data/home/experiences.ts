type ExperiencePoint = {
  text: string
}

type Tag = {
  label: string
}

export type Experience = {
  id: string
  company: string
  role: string
  periodLabel: string
  start: string
  end: string
  location: string
  status?: string
  points: ExperiencePoint[]
  tech: Tag[]
  integrations?: Tag[]
  crms?: Tag[]
}

export const experiences: Experience[] = [
  {
    id: 'maestro',
    company: 'Maestro ABM',
    role: 'Desenvolvedor Backend',
    periodLabel: 'Jun/2023 – Atual',
    start: '2023-06',
    end: 'present',
    location: 'Remoto',
    status: 'Atual',
    points: [
      {
        text: 'Arquitetura e evolução de API multi-tenant em NestJS e TypeScript sustentando plataforma SaaS B2B de Account-Based Marketing.',
      },
      {
        text: 'Ganho de +40% na performance da API e redução de 53% nos custos de infraestrutura por meio de otimizações de arquitetura, AWS e pipelines DevOps.',
      },
      {
        text: 'Desenvolvimento de fluxos com IA generativa (OpenAI) e agentes autônomos para automação comercial, recomendações inteligentes e analytics.',
      },
      {
        text: 'Orquestração de integrações críticas com serviços AWS (EC2, S3, SQS, SES, CodeBuild, CodePipeline), Stripe e mais de 12 CRMs e ERPs.',
      },
    ],
    tech: [{ label: 'NestJS' }, { label: 'TypeScript' }, { label: 'AWS' }],
    integrations: [
      { label: 'Stripe' },
      { label: 'Firebase' },
      { label: 'Metamask' },
      { label: 'PostgreSQL' },
      { label: 'AWS S3' },
      { label: 'EC2' },
      { label: 'CodePipeline' },
      { label: 'CodeBuild' },
      { label: 'SES' },
      { label: 'SQS' },
      { label: 'OpenAI' },
    ],
    crms: [
      { label: 'HubSpot' },
      { label: 'Ploomes' },
      { label: 'Dynamics 365' },
      { label: 'Pipedrive' },
      { label: 'Freshsales' },
      { label: 'PipeRun' },
      { label: 'ActiveCampaign' },
      { label: 'LinkedIn' },
      { label: 'Omie' },
      { label: 'Bitrix24' },
      { label: 'Tldv' },
      { label: 'Mautic' },
    ],
  },
  {
    id: 'farmie',
    company: 'Farmie',
    role: 'Full Stack Blockchain',
    periodLabel: 'Jan/2023 – Jun/2023',
    start: '2023-01',
    end: '2023-06',
    location: 'Remoto',
    points: [
      {
        text: 'Desenvolvimento ponta a ponta de plataforma web e mobile para o agronegócio com Next.js no frontend e API em Fastify com PostgreSQL.',
      },
      {
        text: 'Integração de pagamentos com Stripe, autenticação via Firebase e cobertura de testes automatizados com Vitest.',
      },
      {
        text: 'Construção e testes de smart contracts em Solidity/Hardhat com integração Web3 nas redes Polygon e Solana.',
      },
    ],
    tech: [
      { label: 'Next.js' },
      { label: 'Fastify' },
      { label: 'PostgreSQL' },
      { label: 'TailwindCSS' },
      { label: 'Solidity' },
      { label: 'Hardhat' },
      { label: 'Stripe' },
      { label: 'Firebase' },
      { label: 'Web3' },
      { label: 'Vitest' },
      { label: 'Styled Components' },
    ],
  },
  {
    id: 'interchains',
    company: 'Interchains',
    role: 'Full Stack Blockchain',
    periodLabel: 'Nov/2021 – Jan/2023',
    start: '2021-11',
    end: '2023-01',
    location: 'Remoto',
    points: [
      {
        text: 'Criação e manutenção de aplicações web em React, Next.js e Angular com React Query, TailwindCSS, Chakra UI e Prisma.',
      },
      {
        text: 'Desenvolvimento de APIs REST em Node.js (Express e Fastify) com autenticação JWT, Firebase, PostgreSQL e MySQL.',
      },
      {
        text: 'Integração de carteiras cripto (Metamask, Phantom) e contratos inteligentes em Solidity para plataformas DeFi e tokenização.',
      },
    ],
    tech: [
      { label: 'React' },
      { label: 'Next.js' },
      { label: 'Angular' },
      { label: 'Express' },
      { label: 'Fastify' },
      { label: 'Prisma' },
      { label: 'PostgreSQL' },
      { label: 'MySQL' },
      { label: 'Firebase' },
      { label: 'Solidity' },
      { label: 'Metamask' },
      { label: 'DeFi' },
      { label: 'Chakra UI' },
      { label: 'React Query' },
      { label: 'Phantom' },
    ],
  },
  {
    id: 'game-dev',
    company: 'Projeto Confidencial',
    role: 'Full Stack · Game Dev',
    periodLabel: 'Jun/2019 – Jun/2021',
    start: '2019-06',
    end: '2021-06',
    location: 'Remoto',
    points: [
      {
        text: 'Liderança técnica de equipe de 4 desenvolvedores na criação de engine customizada e sistemas auxiliares, com atuação direta com clientes.',
      },
      {
        text: 'Operação de servidor de jogos em produção atendendo mais de 500 usuários ativos com foco em estabilidade e performance.',
      },
      {
        text: 'Desenvolvimento de aplicação web (React), app mobile (React Native) e backend REST em Node.js com MySQL.',
      },
      {
        text: 'Criação de bots no Discord para automação de moderação, suporte e rotinas operacionais do servidor.',
      },
    ],
    tech: [
      { label: 'React' },
      { label: 'React Native' },
      { label: 'Node.js' },
      { label: 'MySQL' },
      { label: 'Lua' },
    ],
  },
]
