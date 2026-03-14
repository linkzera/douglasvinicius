import type { ReactElement } from 'react'

export type NavItem = {
  id: string
  href: string
  label: string
  mobileIcon: ReactElement
}

export const navItems: NavItem[] = [
  {
    id: 'sobre',
    href: '#sobre',
    label: 'Sobre',
    mobileIcon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
  },
  {
    id: 'experiencia',
    href: '#experiencia',
    label: 'Experiência',
    mobileIcon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    id: 'skills',
    href: '#skills',
    label: 'Skills',
    mobileIcon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
      </svg>
    ),
  },
  {
    id: 'projetos',
    href: '#projetos',
    label: 'Projetos',
    mobileIcon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M3 3h18v4H3z" />
        <path d="M3 10h18v4H3z" />
        <path d="M3 17h18v4H3z" />
      </svg>
    ),
  },
  {
    id: 'educacao',
    href: '#educacao',
    label: 'Educação',
    mobileIcon: (
      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
]
