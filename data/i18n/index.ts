import { dicionarioEn } from './en'
import { dicionarioEs } from './es'
import { dicionarioPtBr } from './pt-BR'
import type { Dictionary, Locale } from './types'

/** Idiomas disponíveis, na ordem de exibição do seletor. */
export const LOCALES: readonly Locale[] = ['pt-BR', 'en', 'es']

/** Idioma padrão — acompanha o <html lang="pt-br"> estático do layout. */
export const IDIOMA_DEFAULT: Locale = 'pt-BR'

export const dicionarios: Record<Locale, Dictionary> = {
  'pt-BR': dicionarioPtBr,
  en: dicionarioEn,
  es: dicionarioEs,
}

/** Valida um valor bruto (ex.: lido do localStorage) como Locale suportado. */
export function eLocaleValido(valor: string | null): valor is Locale {
  return valor !== null && (LOCALES as readonly string[]).includes(valor)
}

export type { Dictionary, Locale }
