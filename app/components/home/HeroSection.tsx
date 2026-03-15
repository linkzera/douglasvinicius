import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-center pt-20 pb-20">
      <div className="dot-grid"></div>
      <div className="hero-glow"></div>
      <div className="hero-glow-right"></div>

      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="fade-in md:text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-2">
            <span className="gradient-text">Douglas Vinicius</span>
          </h1>
          <p className="text-gray-400 font-medium text-xl sm:text-2xl mb-5 flex items-center gap-2 flex-wrap md:justify-center lg:justify-start">
            <svg className="w-5 h-5 text-accent shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
            Backend · Full Stack · Blockchain
          </p>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mb-8 leading-relaxed md:mx-auto lg:mx-0">
            Construindo APIs, plataformas web e integrações complexas com Node.js, TypeScript, NestJS, React, AWS e foco em performance, arquitetura limpa e escalabilidade.
          </p>

          <div className="grid grid-cols-1 min-[480px]:grid-cols-3 gap-3 mb-8 w-full max-w-sm md:mx-auto lg:mx-0">
            <div className="stat-card px-3 py-3 text-center">
              <div className="text-2xl font-bold text-white counter" data-target="6">
                0
              </div>
              <div className="text-[0.7rem] sm:text-xs text-gray-500 mt-0.5 leading-tight">Anos de experiência</div>
            </div>
            <div className="stat-card px-3 py-3 text-center">
              <div className="text-2xl font-bold text-emerald-400">
                +40<span className="text-lg">%</span>
              </div>
              <div className="text-[0.7rem] sm:text-xs text-gray-500 mt-0.5 leading-tight">Ganho de performance</div>
            </div>
            <div className="stat-card px-3 py-3 text-center">
              <div className="text-2xl font-bold text-emerald-400">
                -53<span className="text-lg">%</span>
              </div>
              <div className="text-[0.7rem] sm:text-xs text-gray-500 mt-0.5 leading-tight">Redução de custos</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 md:justify-center lg:justify-start">
            <a
              href="mailto:douglasviniciusenator@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-gray-950 font-semibold text-sm hover:bg-indigo-400 transition-all hover:scale-105 shadow-lg shadow-indigo-500/20"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m2 7 10 7 10-7" />
              </svg>
              E-mail
            </a>
            <Link
              href="https://www.linkedin.com/in/douglasvinicius1/"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 text-gray-300 font-medium text-sm hover:border-accent hover:text-accent transition-all hover:scale-105"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </Link>
            <Link
              href="https://github.com/linkzera"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 text-gray-300 font-medium text-sm hover:border-accent hover:text-accent transition-all hover:scale-105"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </Link>
          </div>
        </div>

        <div className="hidden lg:block fade-in" data-delay={2}>
          <div className="terminal-card p-5">
            <div className="flex items-center gap-1.5 mb-4">
              <span className="w-3 h-3 rounded-full bg-red-500/70"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/70"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/70"></span>
              <span className="ml-3 font-mono text-xs text-gray-600">~/douglas/portfolio</span>
            </div>
            <div className="space-y-0.5">
              <p className="terminal-line">
                <span className="t-prompt">❯</span> <span className="t-cmd">cat stack.json</span>
              </p>
              <p className="terminal-line t-comment"># principais tecnologias</p>
              <p className="terminal-line">
                <span className="t-key">&quot;backend&quot;</span>
                <span className="text-gray-500">:</span> [<span className="t-str">&quot;NestJS&quot;</span>, <span className="t-str">&quot;Fastify&quot;</span>, <span className="t-str">&quot;Node.js&quot;</span>]
              </p>
              <p className="terminal-line">
                <span className="t-key">&quot;frontend&quot;</span>
                <span className="text-gray-500">:</span> [<span className="t-str">&quot;React&quot;</span>, <span className="t-str">&quot;Next.js&quot;</span>, <span className="t-str">&quot;TypeScript&quot;</span>]
              </p>
              <p className="terminal-line">
                <span className="t-key">&quot;blockchain&quot;</span>
                <span className="text-gray-500">:</span> [<span className="t-str">&quot;Solidity&quot;</span>, <span className="t-str">&quot;Ethers.js&quot;</span>]
              </p>
              <p className="terminal-line">
                <span className="t-key">&quot;cloud&quot;</span>
                <span className="text-gray-500">:</span> [<span className="t-str">&quot;AWS&quot;</span>, <span className="t-str">&quot;Docker&quot;</span>]
              </p>
              <p className="terminal-line mt-2">
                <span className="t-prompt">❯</span> <span className="t-cmd">git log --oneline --stat</span>
              </p>
              <p className="terminal-line">
                <span className="t-ok">✓</span> <span className="text-gray-300">perf: api response time</span> <span className="t-num">+40%</span>
              </p>
              <p className="terminal-line">
                <span className="t-ok">✓</span> <span className="text-gray-300">feat: reduce infra costs</span> <span className="t-num">-53%</span>
              </p>
              <p className="terminal-line">
                <span className="t-ok">✓</span> <span className="text-gray-300">feat: multi-tenant api</span>
              </p>
              <p className="terminal-line">
                <span className="t-ok">✓</span> <span className="text-gray-300">feat: smart contracts (Solidity)</span>
              </p>
              <p className="terminal-line mt-2">
                <span className="t-prompt">❯</span> <span className="cursor-blink"></span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
