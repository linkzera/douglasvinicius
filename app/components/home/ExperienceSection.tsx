'use client'

import SectionHeading from './SectionHeading'
import { experiences } from '../../../data/home/experiences'
import { useLocale } from '../../i18n/LocaleProvider'

function joinLabels(items: { label: string }[]) {
  return items.map((item) => item.label).join(' · ')
}

export default function ExperienceSection() {
  const { dicionario } = useLocale()

  return (
    <section id="experiencia" aria-labelledby="experiencia-heading" className="py-20 sm:py-24">
      <div className="fade-in">
        <SectionHeading number="02" title={dicionario.experiencia.titulo} headingId="experiencia-heading" />

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-px bg-line"
          />

          <div className="space-y-16">
            {experiences.map((experience, index) => (
              <article
                key={experience.id}
                className="relative pl-6 sm:pl-10 fade-in"
                data-delay={index + 1}
                data-start={experience.start}
                data-end={experience.end}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[4.5px] top-2.5 w-2 h-2 rounded-full border ${
                    experience.status ? 'bg-accent border-accent' : 'bg-ink border-line'
                  }`}
                />

                <header className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-6 mb-5">
                  <div>
                    <div className="flex items-baseline gap-3 flex-wrap">
                      <h3 className="font-serif text-xl sm:text-2xl tracking-tight text-paper">
                        {dicionario.experiencia.empresas[experience.id] ?? experience.company}
                      </h3>
                      {experience.status && (
                        <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-accent">
                          {dicionario.experiencia.statusAtual}
                        </span>
                      )}
                    </div>
                    <p className="text-paper-dim text-sm mt-1">
                      {dicionario.experiencia.cargos[experience.id]}
                    </p>
                  </div>
                  <div className="font-mono text-xs text-paper-faint sm:text-right sm:shrink-0">
                    <span className="whitespace-nowrap">
                      {dicionario.experiencia.periodos[experience.id] ?? experience.periodLabel}
                    </span>
                    <span className="consolidated-duration"></span>
                    <span className="block mt-0.5">{dicionario.experiencia.localizacao}</span>
                  </div>
                </header>

                <ul className="space-y-2.5 text-sm text-paper-dim max-w-2xl">
                  {dicionario.experiencia.pontos[experience.id].map((ponto) => (
                    <li key={ponto} className="flex gap-3">
                      <span aria-hidden="true" className="text-paper-faint shrink-0 select-none">—</span>
                      <span className="min-w-0">{ponto}</span>
                    </li>
                  ))}
                </ul>

                {experience.tech.length > 0 && (
                  <p className="font-mono text-xs text-paper-faint mt-6 max-w-2xl leading-relaxed">
                    {joinLabels(experience.tech)}
                  </p>
                )}

                {experience.integrations && experience.integrations.length > 0 && (
                  <p className="font-mono text-xs text-paper-faint mt-3 max-w-2xl leading-relaxed">
                    <span className="text-paper-dim/70">{dicionario.experiencia.rotuloIntegracoes} · </span>
                    {joinLabels(experience.integrations)}
                  </p>
                )}

                {experience.crms && experience.crms.length > 0 && (
                  <p className="font-mono text-xs text-paper-faint mt-2 max-w-2xl leading-relaxed">
                    <span className="text-paper-dim/70">{dicionario.experiencia.rotuloCrms} · </span>
                    {joinLabels(experience.crms)}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
