import SectionHeading from './SectionHeading'

const headingIcon = (
  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
)

export default function AboutSection() {
  return (
    <section id="sobre" className="py-20">
      <div className="fade-in">
        <SectionHeading number="01" title="Sobre" icon={headingIcon} />
        <div className="lg:flex gap-10 items-start">
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
            Desenvolvedor de software com sólida experiência em backend, full stack, blockchain e liderança de equipes.
            Histórico consistente de entregas de alto impacto — ganhos de performance superiores a{' '}
            <span className="text-white font-medium">40%</span> e redução de custos em mais de{' '}
            <span className="text-white font-medium">50%</span>. Expertise em arquitetura de software
            (DDD, TDD, Clean Architecture, Hexagonal, Event-Driven, microserviços).
            Ampla vivência com integrações complexas — CRMs, IA generativa e gateways de pagamento.
          </p>
          <div className="hidden lg:flex flex-col gap-2 min-w-44 mt-1">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Remoto / Brasil
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
              </svg>
              PT 🇧🇷 &amp; EN Full Professional
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M12 22V12m0 0V2m0 10H2m10 0h10" />
              </svg>
              Open Source
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
