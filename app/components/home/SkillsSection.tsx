'use client'

import SectionHeading from './SectionHeading'
import { skillGroups } from '../../../data/home/skills'
import { useLocale } from '../../i18n/LocaleProvider'

export default function SkillsSection() {
  const { dicionario } = useLocale()

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20 sm:py-24">
      <div className="fade-in">
        <SectionHeading number="03" title={dicionario.skills.titulo} headingId="skills-heading" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, index) => (
            <article
              key={group.title}
              className="rounded-lg border border-line bg-ink-raise/40 p-5 sm:p-6"
            >
              <div className="flex items-baseline justify-between mb-5">
                <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-accent">
                  {dicionario.skills.grupos[group.title]}
                </h3>
                <span aria-hidden="true" className="font-mono text-[0.65rem] text-paper-faint">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill.label} className="skill-badge">
                    {skill.label}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
