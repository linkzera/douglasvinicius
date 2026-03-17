export type ExperiencePoint = {
  text: string
  color: string
}

export type TechTag = {
  label: string
  dotClass: string
}

export type IntegrationTag = {
  label: string
  dotClass: string
}

export type Experience = {
  id: string
  company: string
  logo?: string
  logoAlt?: string
  role: string
  periodLabel: string
  start: string
  end: string
  location: string
  status?: string
  points: ExperiencePoint[]
  tech: TechTag[]
  integrations?: IntegrationTag[]
  crms?: IntegrationTag[]
}

export const experiences: Experience[] = [
  {
    id: 'maestro',
    company: 'Maestro ABM',
    logo:
      'https://media.licdn.com/dms/image/v2/C4D0BAQF8ZlAj2-R7BQ/company-logo_200_200/company-logo_200_200/0/1644257804703/maestroabm_logo?e=1775088000&v=beta&t=046rQ3nM0G9GLrqiUWKXbGAv1DClpLk3t7QsOgV_eis',
    logoAlt: 'Maestro ABM logo',
    role: 'Desenvolvedor Backend',
    periodLabel: 'Jun/2023 – Atual',
    start: '2023-06',
    end: 'present',
    location: 'Remoto',
    status: 'Atual',
    points: [
      { text: 'API multi-tenant escalável', color: 'bg-accent' },
      {
        text: 'Performance +40% e custos de infra -53% via DevOps',
        color: 'bg-emerald-400',
      },
      { text: 'IA generativa e agentes autônomos para automação', color: 'bg-violet-400' },
    ],
    tech: [
      { label: 'NestJS', dotClass: 'dot-nest' },
      { label: 'TypeScript', dotClass: 'dot-ts' },
      { label: 'AWS', dotClass: 'dot-aws' },
    ],
    integrations: [
      { label: 'Stripe', dotClass: 'dot-stripe' },
      { label: 'Firebase', dotClass: 'dot-firebase' },
      { label: 'Metamask', dotClass: 'dot-metamask' },
      { label: 'PostgreSQL', dotClass: 'dot-pg' },
      { label: 'AWS S3', dotClass: 'dot-aws' },
      { label: 'CodeBuild', dotClass: 'dot-aws' },
      { label: 'SES', dotClass: 'dot-aws' },
      { label: 'SQS', dotClass: 'dot-aws' },
      { label: 'OpenAI', dotClass: 'dot-openai' },
    ],
    crms: [
      { label: 'HubSpot', dotClass: 'dot-hubspot' },
      { label: 'Ploomes', dotClass: 'dot-ploomes' },
      { label: 'Dynamics 365', dotClass: 'dot-dynamics' },
      { label: 'Pipedrive', dotClass: 'dot-pipedrive' },
      { label: 'Freshsales', dotClass: 'dot-freshsales' },
      { label: 'PipeRun', dotClass: 'dot-piperun' },
      { label: 'ActiveCampaign', dotClass: 'dot-activecampaign' },
      { label: 'LinkedIn', dotClass: 'dot-linkedin' },
      { label: 'Omie', dotClass: 'dot-omie' },
      { label: 'Bitrix24', dotClass: 'dot-bitrix24' },
      { label: 'Tldv', dotClass: 'dot-tldv' },
      { label: 'Mautic', dotClass: 'dot-mautic' },
    ],
  },
  {
    id: 'farmie',
    company: 'Farmie',
    logo: 'https://www.farmie.io/_next/image?url=%2Flogo.png&w=256&q=75',
    logoAlt: 'Farmie logo',
    role: 'Full Stack Blockchain',
    periodLabel: 'Jan/2023 – Jun/2023',
    start: '2023-01',
    end: '2023-06',
    location: 'Remoto',
    points: [
      { text: 'Dashboard web/mobile para agronegócio', color: 'bg-accent' },
      { text: 'Gateway de pagamento e autenticação integrados', color: 'bg-accent' },
      {
        text: 'Smart contracts em Solidity/Hardhat (Polygon, Solana) com Vitest',
        color: 'bg-violet-400',
      },
    ],
    tech: [
      { label: 'Next.js', dotClass: 'dot-next' },
      { label: 'Fastify', dotClass: 'dot-fastify' },
      { label: 'TailwindCSS', dotClass: 'dot-tailwind' },
      { label: 'Solidity', dotClass: 'dot-sol' },
      { label: 'Hardhat', dotClass: 'dot-hardhat' },
      { label: 'Stripe', dotClass: 'dot-stripe' },
      { label: 'Firebase', dotClass: 'dot-firebase' },
      { label: 'Web3', dotClass: 'dot-eth' },
      { label: 'Vitest', dotClass: 'dot-green' },
      { label: 'Styled Components', dotClass: 'dot-pink' },
    ],
  },
  {
    id: 'interchains',
    company: 'Interchains',
    logo: 'https://interchains.vercel.app/icon.png',
    logoAlt: 'Interchains logo',
    role: 'Full Stack Blockchain',
    periodLabel: 'Nov/2021 – Jan/2023',
    start: '2021-11',
    end: '2023-01',
    location: 'Remoto',
    points: [
      { text: 'Desenvolvimento frontend multi-framework', color: 'bg-accent' },
      {
        text: 'APIs REST com autenticação JWT e múltiplos bancos',
        color: 'bg-accent',
      },
      {
        text: 'Integração de carteiras e smart contracts para plataformas DeFi',
        color: 'bg-violet-400',
      },
    ],
    tech: [
      { label: 'React', dotClass: 'dot-react' },
      { label: 'Next.js', dotClass: 'dot-next' },
      { label: 'Angular', dotClass: 'dot-angular' },
      { label: 'Fastify', dotClass: 'dot-fastify' },
      { label: 'PostgreSQL', dotClass: 'dot-pg' },
      { label: 'MySQL', dotClass: 'dot-mysql' },
      { label: 'Firebase', dotClass: 'dot-firebase' },
      { label: 'Metamask', dotClass: 'dot-metamask' },
      { label: 'DeFi', dotClass: 'dot-eth' },
      { label: 'Chakra UI', dotClass: 'dot-go' },
      { label: 'React Query', dotClass: 'dot-orange' },
      { label: 'Phantom', dotClass: 'dot-purple' },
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
        text: 'Servidor de jogos com 500+ usuários ativos',
        color: 'bg-yellow-400',
      },
      {
        text: 'Engine de jogo customizada, liderando equipe de 4 pessoas',
        color: 'bg-accent',
      },
      {
        text: 'Web app e aplicativo mobile com API REST integrada',
        color: 'bg-accent',
      },
      {
        text: 'Automações via bots no Discord para o servidor do jogo',
        color: 'bg-indigo-400',
      },
    ],
    tech: [
      { label: 'React', dotClass: 'dot-react' },
      { label: 'React Native', dotClass: 'dot-react' },
      { label: 'Node.js', dotClass: 'dot-node' },
      { label: 'MySQL', dotClass: 'dot-mysql' },
      { label: 'Lua', dotClass: 'dot-lua' },
    ],
  },
]
