import SectionHeading from './SectionHeading'
import { skillGroups } from '../../../data/home/skills'

const headingIcon = (
  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" />
  </svg>
)

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20">
      <div className="fade-in">
        <SectionHeading number="03" title="Habilidades Técnicas" icon={headingIcon} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <article key={group.title} className="p-4 rounded-xl bg-gray-900/40 border border-gray-800/60">
              <div className="flex items-center gap-2 mb-3">
                {group.icon}
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill.label}
                    className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"
                  >
                    <span className={`w-2 h-2 rounded-full ${skill.dotClass} inline-block flex-shrink-0`}></span>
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
