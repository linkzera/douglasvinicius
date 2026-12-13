export type Skill = {
  label: string
}

export type SkillGroup = {
  title: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Linguagens',
    skills: [
      { label: 'TypeScript' },
      { label: 'JavaScript' },
      { label: 'Python' },
      { label: 'Golang' },
      { label: 'Rust' },
      { label: 'Java' },
      { label: 'Solidity' },
    ],
  },
  {
    title: 'Frameworks',
    skills: [
      { label: 'NestJS' },
      { label: 'Fastify' },
      { label: 'React.js' },
      { label: 'Next.js' },
      { label: 'Angular' },
      { label: 'Tailwind' },
    ],
  },
  {
    title: 'Blockchain',
    skills: [
      { label: 'Ethereum' },
      { label: 'Polygon' },
      { label: 'Solana' },
      { label: 'CELO' },
      { label: 'Hardhat' },
      { label: 'Ethers.js' },
    ],
  },
  {
    title: 'DevOps & Cloud',
    skills: [
      { label: 'AWS EC2' },
      { label: 'AWS S3' },
      { label: 'CodePipeline' },
      { label: 'Docker' },
      { label: 'GitHub Actions' },
    ],
  },
  {
    title: 'Banco de Dados',
    skills: [
      { label: 'PostgreSQL' },
      { label: 'MySQL' },
      { label: 'MongoDB' },
      { label: 'Prisma ORM' },
    ],
  },
  {
    title: 'Outros',
    skills: [
      { label: 'Firebase' },
      { label: 'Stripe' },
      { label: 'OpenAI API' },
      { label: 'Postman' },
    ],
  },
]
