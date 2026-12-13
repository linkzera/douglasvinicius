export type Project = {
  id: string
  name: string
  href: string
  logo?: string
  logoAlt: string
  description: string
  tags: string[]
}

export const projects: Project[] = [
  {
    id: 'maestro',
    name: 'Maestro ABM',
    href: 'https://maestroabm.com/',
    logoAlt: 'Maestro ABM logo',
    description:
      'Plataforma SaaS B2B de Account-Based Marketing com automação comercial por IA. Arquitetei APIs multi-tenant em NestJS, integrações com AWS e 12+ CRMs, alcançando +40% de performance e -53% em custos de nuvem.',
    tags: ['NestJS', 'TypeScript', 'AWS', 'IA Generativa'],
  },
  {
    id: 'salinha-p2p',
    name: 'Salinha P2P',
    href: 'https://github.com/linkzera/salinha-p2p-releases',
    logoAlt: 'Salinha P2P logo',
    description:
      'Aplicativo desktop multiplataforma (Windows, Linux e macOS) com comunicação peer-to-peer e pipeline de releases públicos com auto-atualização integrada.',
    tags: ['Desktop', 'P2P', 'Multiplataforma', 'Auto-Update'],
  },
  {
    id: 'caarlos0-timer',
    name: 'caarlos0/timer · Open Source',
    href: 'https://github.com/caarlos0/timer/pull/154',
    logoAlt: 'caarlos0/timer logo',
    description:
      'Contribuição open source mergeada no utilitário CLI em Go de Carlos Becker, adicionando a exibição do horário estimado de término durante a contagem regressiva no terminal.',
    tags: ['Open Source', 'Golang', 'CLI', 'GitHub'],
  },
  {
    id: 'farmie',
    name: 'Farmie',
    href: 'https://www.farmie.io/',
    logo: 'https://www.farmie.io/_next/image?url=%2Flogo.png&w=256&q=75',
    logoAlt: 'Farmie logo',
    description:
      'Plataforma full stack e Web3 para o agronegócio construída ponta a ponta com Next.js, Fastify, PostgreSQL, pagamentos via Stripe e smart contracts em Solidity nas redes Polygon e Solana.',
    tags: ['Next.js', 'Fastify', 'Solidity', 'Stripe'],
  },
  {
    id: 'tokenizeme',
    name: 'TokenizeMe',
    href: 'https://www.tokenizeme.co/',
    logo: 'https://www.tokenizeme.co/images/whoWeAre/logo.svg',
    logoAlt: 'TokenizeMe logo',
    description:
      'Plataforma de tokenização de ativos reais (RWA). Desenvolvimento de interfaces Web3, integração com carteiras Metamask e interação com smart contracts em redes EVM.',
    tags: ['React.js', 'Ethereum', 'Metamask', 'DeFi'],
  },
  {
    id: 'origem',
    name: 'Origem RS',
    href: 'https://www.vinhosdobrasil.com/',
    logo: 'https://www.vinhosdobrasil.com/static/media/logo.656f7843954abbb35d49.png',
    logoAlt: 'Origem RS logo',
    description:
      'Plataforma de vinhos gaúchos combinando rastreabilidade em blockchain, e-commerce e jornada digital de autenticidade para o consumidor final.',
    tags: ['Full Stack', 'Blockchain', 'E-commerce'],
  },
]
