export type Skill = {
  label: string
}

export type SkillGroup = {
  title: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend & Arquitetura',
    skills: [
      { label: 'Node.js' },
      { label: 'NestJS' },
      { label: 'Fastify' },
      { label: 'Express.js' },
      { label: 'Spring Boot' },
      { label: 'DDD' },
      { label: 'Clean Architecture' },
      { label: 'Event-Driven' },
      { label: 'Microservices' },
      { label: 'TDD' },
    ],
  },
  {
    title: 'Linguagens',
    skills: [
      { label: 'TypeScript' },
      { label: 'JavaScript' },
      { label: 'Golang' },
      { label: 'Python' },
      { label: 'Rust' },
      { label: 'Java' },
      { label: 'Solidity' },
      { label: 'Lua' },
    ],
  },
  {
    title: 'DevOps & Cloud',
    skills: [
      { label: 'AWS EC2' },
      { label: 'AWS S3' },
      { label: 'AWS SQS & SES' },
      { label: 'CodePipeline' },
      { label: 'Docker' },
      { label: 'Kubernetes' },
      { label: 'GitHub Actions' },
      { label: 'Linux' },
    ],
  },
  {
    title: 'Dados & IA',
    skills: [
      { label: 'PostgreSQL' },
      { label: 'MySQL' },
      { label: 'MongoDB' },
      { label: 'Redis' },
      { label: 'Prisma ORM' },
      { label: 'OpenAI API' },
      { label: 'AI Agents' },
      { label: 'Firebase' },
      { label: 'Stripe' },
    ],
  },
  {
    title: 'Frontend & Mobile',
    skills: [
      { label: 'React.js' },
      { label: 'Next.js' },
      { label: 'React Native' },
      { label: 'Angular' },
      { label: 'Vue.js' },
      { label: 'Tailwind CSS' },
      { label: 'React Query' },
    ],
  },
  {
    title: 'Blockchain & Web3',
    skills: [
      { label: 'Ethereum' },
      { label: 'Polygon' },
      { label: 'Solana' },
      { label: 'CELO' },
      { label: 'Hardhat' },
      { label: 'Ethers.js' },
      { label: 'Web3.js' },
      { label: 'Metamask' },
    ],
  },
]
