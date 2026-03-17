import SectionHeading from './SectionHeading'
import { experiences } from '../../../data/home/experiences'

const headingIcon = (
  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
  </svg>
)

export default function ExperienceSection() {
  return (
    <section id="experiencia" className="py-20">
      <div className="fade-in">
        <SectionHeading number="02" title="Experiência" icon={headingIcon} />

        <div className="relative space-y-8">
          <div
            aria-hidden="true"
            className="absolute left-[7px] sm:left-[8px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/50 via-gray-700/60 to-gray-700/20"
          />

          {experiences.map((experience, index) => (
            <article
              key={experience.id}
              className="relative pl-5 sm:pl-7 fade-in"
              data-delay={index + 1}
              data-start={experience.start}
              data-end={experience.end}
            >
              <div className="absolute left-0 top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gray-700 border-2 border-gray-950" />
              <div className="p-4 sm:p-5 rounded-xl bg-gray-900/30 border border-gray-800/40 hover:border-gray-700/60 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {experience.logo && (
                        <img
                          src={experience.logo}
                          alt={experience.logoAlt ?? `${experience.company} logo`}
                          width={24}
                          height={24}
                          loading="lazy"
                          decoding="async"
                          fetchPriority="low"
                          className="w-6 h-6 rounded-full object-cover border border-gray-800/40 shadow-sm"
                        />
                      )}
                      <h3 className="text-base font-semibold text-white">{experience.company}</h3>
                      {experience.status && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block"></span>
                          {experience.status}
                        </span>
                      )}
                    </div>
                    <p className="text-accent text-sm font-medium mt-0.5">{experience.role}</p>
                  </div>
                  <div className="self-start text-left sm:text-right sm:self-auto w-full sm:w-44">
                    <span className="text-gray-500 text-xs font-mono sm:whitespace-nowrap">{experience.periodLabel}</span>
                    <span className="consolidated-duration text-gray-300 text-xs font-mono"></span>
                    <div className="flex items-center gap-1 justify-start sm:justify-end mt-1">
                      <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <rect x="2" y="3" width="20" height="14" rx="2" />
                        <path d="M8 21h8M12 17v4" />
                      </svg>
                      <span className="text-xs text-gray-600">{experience.location}</span>
                    </div>
                  </div>
                </div>

                <ul className="exp-list space-y-1.5 text-sm text-gray-400">
                  {experience.points.map((point) => (
                    <li key={point.text} className="flex gap-2 items-center">
                      <span className={`w-2 h-2 rounded-full shrink-0 ${point.color}`}></span>
                      <span className="min-w-0">{point.text}</span>
                    </li>
                  ))}
                </ul>

                {experience.tech.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-gray-800/40">
                    {experience.tech.map((tag) => (
                      <span
                        key={tag.label}
                        className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"
                      >
                        <span className={`w-2 h-2 rounded-full ${tag.dotClass}`}></span>
                        {tag.label}
                      </span>
                    ))}
                  </div>
                )}

                {experience.integrations && experience.integrations.length > 0 && (
                  <div className="space-y-2 mt-4">
                    <div className="text-xs font-semibold uppercase tracking-widest text-gray-300 mb-1.5">
                      Integrações principais
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {experience.integrations.map((integration) => (
                        <span
                          key={integration.label}
                          className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"
                        >
                          <span className={`w-2 h-2 rounded-full ${integration.dotClass}`}></span>
                          {integration.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {experience.crms && experience.crms.length > 0 && (
                  <>
                    <div className="text-xs font-semibold uppercase tracking-widest text-gray-300 mt-3 mb-1.5">
                      CRMs
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {experience.crms.map((crm) => (
                        <span
                          key={crm.label}
                          className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"
                        >
                          <span className={`w-2 h-2 rounded-full ${crm.dotClass}`}></span>
                          {crm.label}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
