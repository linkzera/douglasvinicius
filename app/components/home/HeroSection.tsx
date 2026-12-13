'use client'

import { useLocale } from '../../i18n/LocaleProvider'

export default function HeroSection() {
  const { dicionario } = useLocale()

  return (
    <section className="relative flex min-h-[92svh] flex-col justify-center pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div>
        <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-tight text-paper mb-8">
          Douglas Vinicius
          <span className="block mt-5 font-sans font-medium text-lg sm:text-xl lg:text-2xl leading-snug tracking-normal text-paper-dim">
            {dicionario.hero.profissao}
          </span>
        </h1>

        <p className="text-paper-dim text-base sm:text-lg leading-relaxed max-w-xl mb-10">
          {dicionario.hero.descricao}
        </p>

        <div className="flex flex-wrap items-center gap-3 mb-12">
          <a
            href="mailto:douglasviniciusenator@gmail.com"
            className="inline-flex items-center px-5 py-2.5 rounded-md bg-accent text-ink font-semibold text-sm hover:bg-accent-bright transition-colors"
          >
            {dicionario.hero.ctaEmail}
          </a>
          <a
            href="https://www.linkedin.com/in/douglasvinicius1/"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center px-5 py-2.5 rounded-md border border-line text-paper-dim font-medium text-sm hover:text-paper hover:border-paper-faint transition-colors"
          >
            {dicionario.hero.ctaLinkedin}
          </a>
          <a
            href="https://github.com/linkzera"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center px-5 py-2.5 rounded-md border border-line text-paper-dim font-medium text-sm hover:text-paper hover:border-paper-faint transition-colors"
          >
            {dicionario.hero.ctaGithub}
          </a>
        </div>

        <p className="font-mono text-xs sm:text-[0.8rem] text-paper-faint flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{dicionario.hero.localizacao}</span>
          <span aria-hidden="true" className="text-paper-faint">—</span>
          <span>{dicionario.hero.idiomas}</span>
          <span aria-hidden="true" className="text-paper-faint">—</span>
          <span>
            <span className="counter text-paper-dim" data-target="7">0</span> {dicionario.hero.anosExperiencia}
          </span>
        </p>
      </div>
    </section>
  )
}
