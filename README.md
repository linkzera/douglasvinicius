# douglasvinicius.com.br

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
| [pnpm](https://pnpm.io/) | — |

---

## Como rodar localmente

**Pré-requisitos:** Node.js 20+ e pnpm instalados.

```bash
# Instalar dependências
pnpm install

# Iniciar o servidor de desenvolvimento em http://localhost:3000
pnpm dev
```

---

## Scripts disponíveis

| Comando | Descrição |
|---|---|
| `pnpm dev` | Inicia o servidor de desenvolvimento |
| `pnpm build` | Gera o build de produção |
| `pnpm start` | Inicia o servidor de produção (requer build) |
| `pnpm lint` | Executa o Biome para verificar e formatar o código |
| `pnpm test` | Roda os testes unitários com Jest |
| `pnpm test:coverage` | Roda os testes com relatório de cobertura |
| `pnpm test:e2e` | Roda os testes E2E com Playwright |
| `pnpm test:perf:local` | Roda os testes de performance com Lighthouse |

---

## Testes

### Unitários — Jest

Testes de componentes e páginas usando Jest + React Testing Library. Os specs ficam em `tests/`.

```bash
pnpm test

# Com relatório de cobertura
pnpm test:coverage
```

### E2E — Playwright

Testes end-to-end contra o servidor de desenvolvimento local. O Playwright inicia o servidor em `127.0.0.1:3000` automaticamente (configurado em `playwright.config.ts`).

```bash
pnpm test:e2e
```

### E2E shardado (paralelismo)

Para rodar a suíte dividida em 5 shards (útil localmente ou em CI com workers paralelos):

```bash
# Shard específico (SHARD_INDEX de 0 a 4)
SHARD_INDEX=0 SHARD_COUNT=5 pnpm test:e2e:sharded

# O script scripts/run-e2e-shards.js usa SHARD_INDEX e SHARD_COUNT;
# os padrões são 0 e 5 caso as variáveis não estejam definidas.
```

### Performance — Lighthouse CI

Roda auditorias de performance localmente via Playwright + Lighthouse:

```bash
pnpm test:perf:local
```

---

## CI/CD

Os workflows do GitHub Actions ficam em `.github/workflows/`:

| Workflow | Gatilho | O que faz |
|---|---|---|
| `e2e-parallel` | Push e PR para `main` | Executa os testes Playwright em 5 shards paralelos via matrix strategy |
| `lhci` | PR para `main` | Roda Lighthouse CI com 3 coletas e comenta o link do relatório diretamente no PR |
| `perf` | PR para `main` + cron diário (03:00 UTC) | Audita performance via Lighthouse CI usando `TARGET_URL` |

---

## Performance e Cache-Control

O projeto configura headers de cache explícitos para assets estáticos e respostas HTML.

| Recurso | Header | Estratégia |
|---|---|---|
| `/_next/static/*` | `public, max-age=31536000, immutable` | Cache de longo prazo; arquivos são versionados pelo Next.js no build |
| Páginas HTML (SSR/SSG) | `public, max-age=0, s-maxage=3600, stale-while-revalidate=59` | CDN serve conteúdo cacheado por até 1h; browser sempre revalida |

**Verificar após deploy** (substitua `<URL>` pela URL de produção):

```bash
# Assets estáticos — espera: Cache-Control: public, max-age=31536000, immutable
curl -I https://<URL>/_next/static/<arquivo>

# HTML — espera: Cache-Control: public, max-age=0, s-maxage=3600, stale-while-revalidate=59
curl -I https://<URL>/
```

A configuração está em `vercel.json` (para Vercel, aplicada no edge) e em `next.config.ts` (para outras plataformas de deploy).
