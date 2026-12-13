import type { contactLinks } from '../home/contacts'
import type { experiences } from '../home/experiences'
import type { navItems } from '../home/navigation'
import type { projects } from '../home/projects'
import type { skillGroups } from '../home/skills'

/** Idiomas suportados pelo site. */
export type Locale = 'pt-BR' | 'en' | 'es'

// Ids derivados dos datasets: se um item novo entrar em data/home, o
// compilador obriga a acrescentar a tradução em todos os dicionários.
export type NavItemId = (typeof navItems)[number]['id']
export type ExperienceId = (typeof experiences)[number]['id']
export type ProjectId = (typeof projects)[number]['id']
export type ContactId = (typeof contactLinks)[number]['id']
export type SkillGroupTitle = (typeof skillGroups)[number]['title']

/** Trecho do parágrafo "Sobre"; trechos com destaque ganham peso visual. */
export type SegmentoParagrafo = {
  texto: string
  destaque?: boolean
}

/** Dicionário completo do site: todo texto visível passa por aqui. */
export type Dictionary = {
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
    cargos: Record<ExperienceId, string>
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
  }
  educacao: {
    titulo: string
    curso: string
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
