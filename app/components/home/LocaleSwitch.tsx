'use client'

import { LOCALES, type Locale } from '../../../data/i18n'
import { useLocale } from '../../i18n/LocaleProvider'

/** Rótulos curtos exibidos nos botões — iguais nos três idiomas. */
const ROTULOS: Record<Locale, string> = {
  'pt-BR': 'PT',
  en: 'EN',
  es: 'ES',
}

type Props = {
  /** Classes extras do container (a visibilidade desktop/mobile fica com o pai). */
  className?: string
}

/**
 * Seletor de idioma PT/EN/ES — três botões tipográficos em fonte mono.
 * O idioma ativo fica em text-paper com aria-pressed="true"; os inativos em
 * text-paper-faint com hover em accent. Acessível por teclado (button nativo).
 */
export default function LocaleSwitch({ className }: Props) {
  const { idioma, trocarIdioma, dicionario } = useLocale()

  return (
    <fieldset
      aria-label={dicionario.idioma.grupo}
      className={['flex items-center gap-2 font-mono text-xs border-0 p-0 m-0 min-w-0', className]
        .filter(Boolean)
        .join(' ')}
    >
      {LOCALES.map((opcao) => (
        <button
          key={opcao}
          type="button"
          aria-pressed={opcao === idioma}
          aria-label={dicionario.idioma.trocarPara[opcao]}
          onClick={() => trocarIdioma(opcao)}
          className={
            opcao === idioma
              ? 'px-1 py-0.5 text-paper transition-colors'
              : 'px-1 py-0.5 text-paper-faint hover:text-accent transition-colors'
          }
        >
          {ROTULOS[opcao]}
        </button>
      ))}
    </fieldset>
  )
}
