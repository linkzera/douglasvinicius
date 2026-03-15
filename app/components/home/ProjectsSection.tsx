import SectionHeading from './SectionHeading'
import { projects } from '../../../data/home/projects'

const headingIcon = (
  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="m15 14 5-5-5-5" />
    <path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13" />
  </svg>
)

export default function ProjectsSection() {
  return (
    <section id="projetos" className="py-20">
      <div className="fade-in">
        <SectionHeading number="04" title="Projetos" icon={headingIcon} />

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div key={project.id} className="relative group">
              <a
                href={project.href}
                target="_blank"
                rel="noopener"
                className="project-card block rounded-xl border border-gray-800 bg-gray-900/50 p-5"
              >
                <div className="flex items-start justify-between mb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <img
                      src={project.logo}
                      alt={project.logoAlt}
                      width={32}
                      height={32}
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                      className="w-8 h-8 rounded-full object-cover border border-gray-800/30 shadow-sm shrink-0"
                    />
                    <h3 className="font-semibold text-white group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>
                  </div>
                  <svg
                    className="w-4 h-4 text-gray-600 group-hover:text-accent transition-colors shrink-0 mt-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </a>

              {/* Preview panel — hidden on mobile, appears on hover on md+ */}
              <div className="project-preview hidden md:block">
                <div className="project-preview-chrome">
                  <span /><span /><span />
                  <div className="project-preview-url">{project.href.replace('https://', '')}</div>
                </div>
                <img
                  src={`https://image.thum.io/get/width/800/crop/500/${project.href}`}
                  alt={`Preview de ${project.name}`}
                  loading="lazy"
                  className="w-full h-[160px] object-cover object-top"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
