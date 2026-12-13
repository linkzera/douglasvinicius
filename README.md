# douglasvinicius.com

Portfólio pessoal de **Douglas Vinicius**, desenvolvedor Full Stack. O site apresenta projetos, experiências, habilidades e formas de contato, construído com foco em performance, acessibilidade e boas práticas modernas de desenvolvimento web.

---

## Stack

| Tecnologia | Versão |
|---|---|
| [Next.js](https://nextjs.org/) | 16 |
| [React](https://react.dev/) | 19 |
| [TypeScript](https://www.typescriptlang.org/) | 5 |
| [TailwindCSS](https://tailwindcss.com/) | 3 |
| [Biome](https://biomejs.dev/) | 2 |
|

---

## Como rodar localmente

**Pré-requisitos:** Node.js 20+.

```bash
# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento em http://localhost:3000
npm run dev
```

---

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run start` | Serve o export estático (`out/`) em http://localhost:3000 (requer `npm run build`) |
| `npm run lint` | Executa o Biome para verificar e formatar o código |
| `npm run test` | Roda os testes unitários com Jest |
| `npm run test:coverage` | Roda os testes com relatório de cobertura |
| `npm run test:e2e` | Roda os testes E2E com Playwright |
| `npm run test:perf:local` | Roda os testes de performance com Lighthouse |

---

## Testes

### Unitários — Jest

Testes de componentes e páginas usando Jest + React Testing Library. Os specs ficam em `tests/`.

```bash
npm run test

# Com relatório de cobertura
npm run test:coverage
```

### E2E — Playwright

Testes end-to-end contra o servidor de desenvolvimento local. O Playwright inicia o servidor em `127.0.0.1:3000` automaticamente (configurado em `playwright.config.ts`).

```bash
npm run test:e2e
```

### E2E shardado (paralelismo)

Para rodar a suíte dividida em 5 shards (útil localmente ou em CI com workers paralelos):

```bash
# Shard específico (SHARD_INDEX de 0 a 4)
SHARD_INDEX=0 SHARD_COUNT=5 npm run test:e2e:sharded

# O script scripts/run-e2e-shards.js usa SHARD_INDEX e SHARD_COUNT;
# os padrões são 0 e 5 caso as variáveis não estejam definidas.
```

### Performance — Lighthouse CI

Roda auditorias de performance localmente via Playwright + Lighthouse:

```bash
npm run test:perf:local
```

---

## CI/CD

Os workflows do GitHub Actions ficam em `.github/workflows/`:

| Workflow | Gatilho | O que faz |
|---|---|---|
| `e2e-parallel` | Push e PR para `main` | Executa os testes Playwright em 5 shards paralelos via matrix strategy |
| `lhci` | PR para `main` | Roda Lighthouse CI com 3 coletas e comenta o link do relatório diretamente no PR |
| `perf` | PR para `main` + cron diário (03:00 UTC) | Audita performance via Lighthouse CI usando `TARGET_URL` |
| `deploy-pages` | Push para `main` + manual | Lint + testes + build estático e publicação no GitHub Pages (douglasvinicius.com) |

---

## Deploy — GitHub Pages

O site é publicado como **export estático** (`output: 'export'` no `next.config.ts`) via GitHub Actions.

**Pipeline (`deploy-pages`):** push para `main` → lint → testes unitários → `npm run build` (gera `out/`) → arquivo `CNAME` com `douglasvinicius.com` → publicação no GitHub Pages.

**Configuração do repositório (Settings → Pages):**
- Source: **GitHub Actions**
- Custom domain: `douglasvinicius.com`
- Enforce HTTPS: habilitar após o certificado ser emitido (DNS precisa estar apontando primeiro)

**DNS (registro/gerenciamento na Hostinger):**

| Tipo | Nome | Valor |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `linkzera.github.io` |

**Sem domínio próprio (fallback):** defina a variável de repositório `PAGES_BASE_PATH=/douglasvinicius`, remova o passo "Adicionar domínio customizado (CNAME)" do workflow e o site passará a responder em `linkzera.github.io/douglasvinicius`.

## Caching no GitHub Pages

O GitHub Pages **não permite customizar headers** de resposta: todo conteúdo é servido com `Cache-Control: max-age=600` e ETag/Last-Modified, então o browser revalida após 10 minutos (304 se inalterado). Os assets do Next em `_next/static/` têm nome versionado por hash, então mudanças de conteúdo geram URLs novas automaticamente — não há risco de stale cache agressivo.

O `vercel.json` só se aplica a deploys na Vercel (se o espelho `douglasvinicius.vercel.app` continuar ativo) e é ignorado no GitHub Pages.
