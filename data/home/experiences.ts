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
      { text: 'API multi-tenant escalável' },
      { text: 'Performance +40% e custos de infra -53% via DevOps' },
      { text: 'IA generativa e agentes autônomos para automação' },
    ],
    tech: [{ label: 'NestJS' }, { label: 'TypeScript' }, { label: 'AWS' }],
    integrations: [
      { label: 'Stripe' },
      { label: 'Firebase' },
      { label: 'Metamask' },
      { label: 'PostgreSQL' },
      { label: 'AWS S3' },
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
      { text: 'Dashboard web/mobile para agronegócio' },
      { text: 'Gateway de pagamento e autenticação integrados' },
      { text: 'Smart contracts em Solidity/Hardhat (Polygon, Solana) com Vitest' },
    ],
    tech: [
      { label: 'Next.js' },
      { label: 'Fastify' },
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
      { text: 'Desenvolvimento frontend multi-framework' },
      { text: 'APIs REST com autenticação JWT e múltiplos bancos' },
      { text: 'Integração de carteiras e smart contracts para plataformas DeFi' },
    ],
    tech: [
      { label: 'React' },
      { label: 'Next.js' },
      { label: 'Angular' },
      { label: 'Fastify' },
      { label: 'PostgreSQL' },
      { label: 'MySQL' },
      { label: 'Firebase' },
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
      { text: 'Servidor de jogos com 500+ usuários ativos' },
      { text: 'Engine de jogo customizada, liderando equipe de 4 pessoas' },
      { text: 'Web app e aplicativo mobile com API REST integrada' },
      { text: 'Automações via bots no Discord para o servidor do jogo' },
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
