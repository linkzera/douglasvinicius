'use client'

import { Fragment } from 'react'
import SectionHeading from './SectionHeading'
import { useLocale } from '../../i18n/LocaleProvider'

export default function AboutSection() {
  const { dicionario } = useLocale()

  return (
    <section id="sobre" aria-labelledby="sobre-heading" className="py-20 sm:py-24">
      <div className="fade-in">
        <SectionHeading number="01" title={dicionario.sobre.titulo} headingId="sobre-heading" />

        <div className="lg:flex lg:items-start lg:justify-between lg:gap-16">
          <p className="text-lg sm:text-xl leading-relaxed text-paper-dim max-w-2xl">
            {dicionario.sobre.paragrafo.map((segmento) =>
              segmento.destaque ? (
                <span key={segmento.texto} className="text-paper font-medium">
                  {segmento.texto}
                </span>
              ) : (
                <Fragment key={segmento.texto}>{segmento.texto}</Fragment>
              )
            )}
          </p>

          <ul className="mt-8 lg:mt-1 font-mono text-xs text-paper-faint flex flex-row flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-2 lg:items-end lg:text-right shrink-0">
            <li>{dicionario.sobre.fatos.localizacao}</li>
            <li>{dicionario.sobre.fatos.idiomas}</li>
            <li>{dicionario.sobre.fatos.openSource}</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
