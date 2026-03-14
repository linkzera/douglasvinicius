# AGENTS

Sempre responda em Português do Brasil.

## Build, test, and lint commands

- `npm run dev` inicia o Next.js localmente.
- `npm run build` cria o build de produção.
- `npm run lint` executa o ESLint nos arquivos `.ts`, `.tsx`, `.js` e `.jsx`.
- `npx eslint app/components/home/NavBar.tsx` lint de um arquivo único.
- `npm run test` executa a suíte Jest.
- `npm run test -- --runTestsByPath tests/home/HeroSection.test.tsx` executa um arquivo de teste Jest isolado.
- `npm run test:coverage` executa o Jest com cobertura.
- `npm run test:e2e` executa os testes Playwright (o config inicializa `npm run dev` em 127.0.0.1:3000 quando necessário).
- `npm run test:e2e -- tests/e2e/home.spec.ts` executa um spec Playwright isolado.

## Arquitetura (alto nível)

- Site em Next.js (App Router). `app/layout.tsx` é o shell do documento (lang=pt-br, metadata, JSON-LD, fonts, Analytics).
- `app/page.tsx` compõe a página usando componentes em `app/components/home/*` e monta `app/components/SiteScripts.tsx` no final.
- Conteúdo dirigido por dados em `data/home/*` (experiências, projetos, navegação, contatos, skills). Componentes mapeiam esses arrays.
- `SiteScripts.tsx` concentra comportamento browser-only e delega para hooks:
  - `useLayoutScripts`: observers de fade-in, estado ativo da nav, menu mobile, botão voltar ao topo e ano do rodapé.
  - `useRedirectToast`: intercepta links com `data-redirect-message` e mostra toast de confirmação.
  - `useCountersAndDurations`: anima counters e calcula durações consolidadas.
- Estrutura de testes:
  - `tests/home/*` cobre seções e scripts do cliente.
  - `tests/page.test.tsx` smoke-test da composição da página.
  - `tests/e2e/*` contém os testes Playwright.

## Convenções-chave

- Tudo voltado ao usuário deve ficar em Português do Brasil (pt-br).
- Atualize conteúdo em `data/home/*` — componentes são apresentação.
- Arquivos em `data/home` usam `.tsx` quando incluem SVGs/ReactElements inline (navegação, contatos, skills).
- Preserve IDs, classes e `data-` attributes usados por `SiteScripts` e testes: `sobre`, `experiencia`, `skills`, `projetos`, `educacao`, classes `.nav-link`, `.mobile-nav-link`, `.fade-in`, `.counter`, `.consolidated-duration`, e IDs `menu-btn`, `mobile-menu`, `mobile-menu-toggle`, `scroll-top`, `redirect-toast`, `current-year`, além de `data-start`, `data-end`, `data-redirect-message`.
- Mantenha efeitos do lado do cliente centralizados em `SiteScripts`.
- Use alias `@/` nos imports; testes também usam `app/*`.
- Se mudar host/porta dos testes, atualize `playwright.config.ts` (baseURL) e `next.config.ts` (allowedDevOrigins).
- Ao escrever testes de seção, importe o dataset correspondente e valide a renderização mapeada.
- Nunca colocar Co-authored-by em commits de IA. Use mensagens de commit claras e descritivas, e deixe o histórico limpo.
---

> Nota: este arquivo substitui `.github/copilot-instructions.md`. Se preferir, remova o antigo arquivo `.github/copilot-instructions.md` após confirmar a migração.
