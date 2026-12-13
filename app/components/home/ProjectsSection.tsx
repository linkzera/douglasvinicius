'use client'

import SectionHeading from './SectionHeading'
import LogoImage from './LogoImage'
import { projects } from '../../../data/home/projects'
import { useLocale } from '../../i18n/LocaleProvider'

export default function ProjectsSection() {
  const { dicionario } = useLocale()

  return (
    <section id="projetos" aria-labelledby="projetos-heading" className="py-20 sm:py-24">
      <div className="fade-in">
        <SectionHeading number="04" title={dicionario.projetos.titulo} headingId="projetos-heading" />

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div key={project.id} className="group">
              <a
                href={project.href}
                target="_blank"
                rel="noopener"
                className="project-card flex flex-col h-full rounded-lg border border-line bg-transparent p-6"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <LogoImage src={project.logo} alt={project.logoAlt} size="md" />
                    <h3 className="font-serif text-xl tracking-tight text-paper group-hover:text-accent transition-colors truncate">
                      {project.name}
                    </h3>
                  </div>
                  <svg
                    className="w-4 h-4 text-paper-faint group-hover:text-accent transition-colors shrink-0 mt-1.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M9 7h8v8" />
                  </svg>
                </div>
                <p className="text-paper-dim text-sm leading-relaxed mb-5">
                  {dicionario.projetos.descricoes[project.id]}
                </p>
                <p className="font-mono text-xs text-paper-faint mt-auto">
                  {project.tags.map((tag) => dicionario.projetos.tags[tag] ?? tag).join(' · ')}
                </p>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
