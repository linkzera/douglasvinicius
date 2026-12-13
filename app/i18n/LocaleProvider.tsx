'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { dicionarios, eLocaleValido, IDIOMA_DEFAULT, type Locale } from '../../data/i18n'
import type { Dictionary } from '../../data/i18n/types'

const CHAVE_STORAGE = 'locale'

type ValorContexto = {
  /** Idioma ativo. */
  idioma: Locale
  /** Troca o idioma e persiste a escolha no localStorage. */
  trocarIdioma: (novoIdioma: Locale) => void
  /** Dicionário do idioma ativo. */
  dicionario: Dictionary
}

/**
 * Valor padrão em pt-BR: componentes renderizados sem o provider (prerender
 * e testes que montam seções isoladas) seguem em pt-BR, o que mantém o HTML
 * estático e os contratos dos testes intactos.
 */
const valorDefault: ValorContexto = {
  idioma: IDIOMA_DEFAULT,
  trocarIdioma: () => {},
  dicionario: dicionarios[IDIOMA_DEFAULT],
}

const LocaleContext = createContext<ValorContexto>(valorDefault)

export default function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [idioma, setIdioma] = useState<Locale>(IDIOMA_DEFAULT)

  // Pós-mount: aplica o idioma salvo sem quebrar a hidratação — o primeiro
  // render (servidor e cliente) é sempre pt-BR; um flash breve é aceitável.
  useEffect(() => {
    const salvo = window.localStorage.getItem(CHAVE_STORAGE)
    if (eLocaleValido(salvo)) setIdioma(salvo)
  }, [])

  // Mantém <html lang> e <title> em sincronia com o idioma ativo.
  useEffect(() => {
    document.documentElement.lang = idioma
    document.title = dicionarios[idioma].seo.titulo
  }, [idioma])

  const trocarIdioma = useCallback((novoIdioma: Locale) => {
    setIdioma(novoIdioma)
    window.localStorage.setItem(CHAVE_STORAGE, novoIdioma)
  }, [])

  const valor = useMemo<ValorContexto>(
    () => ({ idioma, trocarIdioma, dicionario: dicionarios[idioma] }),
    [idioma, trocarIdioma]
  )

  return <LocaleContext.Provider value={valor}>{children}</LocaleContext.Provider>
}

/** Acesso ao idioma ativo e ao dicionário corrente (pt-BR por padrão). */
export function useLocale() {
  return useContext(LocaleContext)
}
