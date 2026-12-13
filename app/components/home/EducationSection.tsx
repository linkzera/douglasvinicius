'use client'

import SectionHeading from './SectionHeading'
import { useLocale } from '../../i18n/LocaleProvider'

export default function EducationSection() {
  const { dicionario } = useLocale()

  return (
    <section id="educacao" aria-labelledby="educacao-heading" className="py-20 sm:py-24">
      <div className="fade-in">
        <SectionHeading number="05" title={dicionario.educacao.titulo} headingId="educacao-heading" />

        <div className="border-t border-line divide-y divide-line max-w-3xl">
          <div className="py-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-8">
            <div>
              <h3 className="font-serif text-lg tracking-tight text-paper">
                Universidade Estácio de Sá
              </h3>
              <p className="text-paper-dim text-sm mt-1">
                {dicionario.educacao.curso}
              </p>
            </div>
            <p className="font-mono text-xs text-paper-faint sm:text-right sm:shrink-0">
              {dicionario.educacao.estacioPeriodo} · {dicionario.educacao.concluido}
            </p>
          </div>

          <div className="py-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-8">
            <div>
              <h3 className="font-serif text-lg tracking-tight text-paper">Alura</h3>
              <p className="text-paper-dim text-sm mt-1">
                {dicionario.educacao.aluraCurso}
              </p>
            </div>
            <p className="font-mono text-xs text-paper-faint sm:text-right sm:shrink-0">
              {dicionario.educacao.aluraPeriodo} · {dicionario.educacao.concluido}
            </p>
          </div>

          <div className="py-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-8">
            <div>
              <h3 className="font-serif text-lg tracking-tight text-paper">
                Workshop Digibee Hybrid Integration Platform
              </h3>
              <p className="text-paper-dim text-sm mt-1">Digibee · {dicionario.educacao.certificado}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
