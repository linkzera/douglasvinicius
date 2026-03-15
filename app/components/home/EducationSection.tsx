import SectionHeading from './SectionHeading'

const headingIcon = (
  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
)

export default function EducationSection() {
  return (
    <section id="educacao" className="py-20">
      <div className="fade-in">
        <SectionHeading number="05" title="Educação" icon={headingIcon} />
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-white">Universidade Estácio de Sá</h3>
            <p className="text-accent text-sm mt-0.5">Tecnólogo em Análise e Desenvolvimento de Sistemas</p>
            <p className="text-gray-500 text-sm mt-1 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
              Nov/2021 – Abr/2024 · Concluído
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M12 2l2.09 6.26L20 9.27l-5 4.87 1.18 6.88L12 17.77l-4.18 3.25L9 13.14 4 9.27l5.91-.01z" />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-white">Workshop Digibee Hybrid Integration Platform</h3>
            <p className="text-accent text-sm mt-0.5">Digibee · Certificado</p>
          </div>
        </div>
      </div>
    </section>
  )
}
