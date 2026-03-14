import type { ReactElement } from 'react'

export type Skill = {
  label: string
  dotClass: string
}

export type SkillGroup = {
  title: string
  icon: ReactElement
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Linguagens',
    icon: (
      <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    skills: [
      { label: 'TypeScript', dotClass: 'dot-ts' },
      { label: 'JavaScript', dotClass: 'dot-js' },
      { label: 'Python', dotClass: 'dot-py' },
      { label: 'Golang', dotClass: 'dot-go' },
      { label: 'Rust', dotClass: 'dot-rs' },
      { label: 'Java', dotClass: 'dot-java' },
      { label: 'Solidity', dotClass: 'dot-sol' },
    ],
  },
  {
    title: 'Frameworks',
    icon: (
      <svg className="w-4 h-4 text-violet-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
    skills: [
      { label: 'NestJS', dotClass: 'dot-nest' },
      { label: 'Fastify', dotClass: 'dot-fastify' },
      { label: 'React.js', dotClass: 'dot-react' },
      { label: 'Next.js', dotClass: 'dot-next' },
      { label: 'Angular', dotClass: 'dot-angular' },
      { label: 'Tailwind', dotClass: 'dot-tailwind' },
    ],
  },
  {
    title: 'Blockchain',
    icon: (
      <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
    skills: [
      { label: 'Ethereum', dotClass: 'dot-eth' },
      { label: 'Polygon', dotClass: 'dot-purple' },
      { label: 'Solana', dotClass: 'dot-pink' },
      { label: 'CELO', dotClass: 'dot-green' },
      { label: 'Hardhat', dotClass: 'dot-amber' },
      { label: 'Ethers.js', dotClass: 'dot-blue-light' },
    ],
  },
  {
    title: 'DevOps & Cloud',
    icon: (
      <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    skills: [
      { label: 'AWS EC2', dotClass: 'dot-aws' },
      { label: 'AWS S3', dotClass: 'dot-aws' },
      { label: 'CodePipeline', dotClass: 'dot-aws' },
      { label: 'Docker', dotClass: 'dot-docker' },
      { label: 'GitHub Actions', dotClass: 'dot-gray' },
    ],
  },
  {
    title: 'Banco de Dados',
    icon: (
      <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
      </svg>
    ),
    skills: [
      { label: 'PostgreSQL', dotClass: 'dot-pg' },
      { label: 'MySQL', dotClass: 'dot-blue' },
      { label: 'MongoDB', dotClass: 'dot-mongo' },
      { label: 'Prisma ORM', dotClass: 'dot-indigo' },
    ],
  },
  {
    title: 'Outros',
    icon: (
      <svg className="w-4 h-4 text-pink-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
      </svg>
    ),
    skills: [
      { label: 'Firebase', dotClass: 'dot-yellow' },
      { label: 'Stripe', dotClass: 'dot-purple-light' },
      { label: 'OpenAI API', dotClass: 'dot-green-light' },
      { label: 'Postman', dotClass: 'dot-orange' },
    ],
  },
]
