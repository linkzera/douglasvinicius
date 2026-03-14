export type Project = {
  id: string
  name: string
  href: string
  logo: string
  logoAlt: string
  description: string
  tags: string[]
}

export const projects: Project[] = [
  {
    id: 'maestro',
    name: 'Maestro ABM',
    href: 'https://maestroabm.com/',
    logo:
      'https://media.licdn.com/dms/image/v2/C4D0BAQF8ZlAj2-R7BQ/company-logo_200_200/company-logo_200_200/0/1644257804703/maestroabm_logo?e=1775088000&v=beta&t=046rQ3nM0G9GLrqiUWKXbGAv1DClpLk3t7QsOgV_eis',
    logoAlt: 'Maestro ABM logo',
    description:
      'Plataforma ABM B2B com automação de vendas por IA. API multi-tenant em NestJS, integrações AWS e CRMs.',
    tags: ['NestJS', 'TypeScript', 'AWS', 'IA Generativa'],
  },
  {
    id: 'farmie',
    name: 'Farmie',
    href: 'https://www.farmie.io/',
    logo: 'https://www.farmie.io/_next/image?url=%2Flogo.png&w=256&q=75',
    logoAlt: 'Farmie logo',
    description:
      'Plataforma Web3 para agronegócio. Dashboard full stack, smart contracts em Solidity e integração Stripe.',
    tags: ['Next.js', 'Solidity', 'Web3', 'Stripe'],
  },
  {
    id: 'tokenizeme',
    name: 'TokenizeMe',
    href: 'https://www.tokenizeme.co/',
    logo: 'https://www.tokenizeme.co/images/whoWeAre/logo.svg',
    logoAlt: 'TokenizeMe logo',
    description:
      'Tokenização de ativos reais. Interfaces Web3, integração com Metamask e smart contracts EVM.',
    tags: ['React.js', 'Ethereum', 'Metamask', 'DeFi'],
  },
  {
    id: 'origem',
    name: 'Origem RS',
    href: 'https://www.vinhosdobrasil.com/',
    logo: 'https://www.vinhosdobrasil.com/static/media/logo.656f7843954abbb35d49.png',
    logoAlt: 'Origem RS logo',
    description:
      'Plataforma de vinhos gaúchos com rastreabilidade blockchain, e-commerce e experiência para o consumidor.',
    tags: ['Full Stack', 'Blockchain', 'E-commerce'],
  },
]
