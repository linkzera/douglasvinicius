/** Idiomas suportados pelo site. */
export type Locale = 'pt-BR' | 'en' | 'es'

// Chaves derivadas dos módulos de dados. Hoje os datasets declaram tipos
// anotados (ex.: `title: string`), então estas derivas resolvem para string
// e a cobertura completa é garantida pelos fallbacks dos componentes (texto
// do dataset quando falta tradução), não pelo compilador. Se um dia os
// datasets usarem `as const`/`satisfies`, estas mesmas derivas passam a exigir
// a tradução de cada item em todos os dicionários automaticamente.
export type NavItemId = (typeof import('../home/navigation'))['navItems'][number]['id']
export type ExperienceId = (typeof import('../home/experiences'))['experiences'][number]['id']
export type ProjectId = (typeof import('../home/projects'))['projects'][number]['id']
export type ContactId = (typeof import('../home/contacts'))['contactLinks'][number]['id']
export type SkillGroupTitle = (typeof import('../home/skills'))['skillGroups'][number]['title']

/** Trecho do parágrafo "Sobre"; trechos com destaque ganham peso visual. */
export type SegmentoParagrafo = {
  texto: string
  destaque?: boolean
}

/** Dicionário completo do site: todo texto visível passa por aqui. */
export type Dictionary = {
  seo: {
    titulo: string
  }
  idioma: {
    grupo: string
    trocarPara: Record<Locale, string>
  }
  nav: {
    rotulo: string
    itens: Record<NavItemId, string>
    contato: string
    menu: string
  }
  hero: {
    profissao: string
    descricao: string
    ctaEmail: string
    ctaLinkedin: string
    ctaGithub: string
    localizacao: string
    idiomas: string
    anosExperiencia: string
  }
  sobre: {
    titulo: string
    paragrafo: SegmentoParagrafo[]
    fatos: {
      localizacao: string
      idiomas: string
      openSource: string
    }
  }
  experiencia: {
    titulo: string
    empresas: Record<ExperienceId, string>
    cargos: Record<ExperienceId, string>
    periodos: Record<ExperienceId, string>
    statusAtual: string
    localizacao: string
    pontos: Record<ExperienceId, string[]>
    rotuloIntegracoes: string
    rotuloCrms: string
  }
  skills: {
    titulo: string
    grupos: Record<SkillGroupTitle, string>
  }
  projetos: {
    titulo: string
    descricoes: Record<ProjectId, string>
    tags: Record<string, string>
    placeholderLogo: string
  }
  educacao: {
    titulo: string
    curso: string
    estacioPeriodo: string
    aluraCurso: string
    aluraPeriodo: string
    concluido: string
    certificado: string
  }
  rodape: {
    labelsContato: Record<ContactId, string>
    mensagensRedirect: Record<ContactId, string>
    menu: string
    abrirMenu: string
    toastTexto: string
    toastBotao: string
    voltarAoTopo: string
  }
}
