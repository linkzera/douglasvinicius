import SiteScripts from './components/SiteScripts'

export default function Home() {
  return (
    <>
      {/* ══════════════════════════════════════════════
           NAVBAR
      ══════════════════════════════════════════════ */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-gray-950/80 backdrop-blur border-b border-gray-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="w-7 h-7 rounded-lg bg-accent/20 border border-accent/30 flex items-center justify-center text-accent text-xs font-bold group-hover:bg-accent/30 transition-colors">DV</span>
            <span className="hidden sm:block text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">douglasvinicius</span>
          </a>
          <ul className="hidden sm:flex gap-6 text-sm font-medium text-gray-400">
            <li><a href="#sobre"       className="nav-link hover:text-white transition-colors">Sobre</a></li>
            <li><a href="#experiencia" className="nav-link hover:text-white transition-colors">Experiência</a></li>
            <li><a href="#skills"      className="nav-link hover:text-white transition-colors">Skills</a></li>
            <li><a href="#projetos"    className="nav-link hover:text-white transition-colors">Projetos</a></li>
            <li><a href="#educacao"    className="nav-link hover:text-white transition-colors">Educação</a></li>
          </ul>
          <div className="flex items-center gap-2">
            <a href="mailto:douglasviniciusenator@gmail.com"
               className="hidden sm:inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors font-medium">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
              Contato
            </a>
            <button id="menu-btn" className="sm:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-lg hover:bg-gray-800 transition-colors" aria-label="Menu">
              <span className="block w-5 h-0.5 bg-gray-300 transition-all duration-300" id="bar1"></span>
              <span className="block w-5 h-0.5 bg-gray-300 transition-all duration-300" id="bar2"></span>
              <span className="block w-4 h-0.5 bg-gray-300 transition-all duration-300" id="bar3"></span>
            </button>
          </div>
        </div>
        <div id="mobile-menu" className="sm:hidden border-t border-gray-800/80 bg-gray-950/98">
          <ul className="flex flex-col px-4 py-2 gap-0.5 text-sm font-medium text-gray-400">
            <li><a href="#sobre" className="mobile-nav-link flex items-center gap-3 py-2.5 hover:text-white transition-colors">
              <span className="w-6 h-6 rounded-md bg-gray-800 flex items-center justify-center text-accent">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
              </span>Sobre
            </a></li>
            <li><a href="#experiencia" className="mobile-nav-link flex items-center gap-3 py-2.5 hover:text-white transition-colors">
              <span className="w-6 h-6 rounded-md bg-gray-800 flex items-center justify-center text-accent">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
              </span>Experiência
            </a></li>
            <li><a href="#skills" className="mobile-nav-link flex items-center gap-3 py-2.5 hover:text-white transition-colors">
              <span className="w-6 h-6 rounded-md bg-gray-800 flex items-center justify-center text-accent">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>
              </span>Skills
            </a></li>
            <li><a href="#projetos" className="mobile-nav-link flex items-center gap-3 py-2.5 hover:text-white transition-colors">
              <span className="w-6 h-6 rounded-md bg-gray-800 flex items-center justify-center text-accent">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 3h18v4H3z"/><path d="M3 10h18v4H3z"/><path d="M3 17h18v4H3z"/></svg>
              </span>Projetos
            </a></li>
            <li><a href="#educacao" className="mobile-nav-link flex items-center gap-3 py-2.5 hover:text-white transition-colors">
              <span className="w-6 h-6 rounded-md bg-gray-800 flex items-center justify-center text-accent">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </span>Educação
            </a></li>
            <li className="pt-2 border-t border-gray-800 mt-1">
              <a href="mailto:douglasviniciusenator@gmail.com" className="flex items-center gap-3 py-2.5 text-accent hover:text-indigo-300 transition-colors">
                <span className="w-6 h-6 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
                </span>Contato
              </a>
            </li>
          </ul>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* ══════════════════════════════════════════════
             HERO
        ══════════════════════════════════════════════ */}
        <section className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-center pt-20 pb-20">
          <div className="dot-grid"></div>
          <div className="hero-glow"></div>
          <div className="hero-glow-right"></div>

          {/* Two-col on large screens */}
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">

            {/* Left: content */}
            <div className="fade-in">
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-2">
                <span className="gradient-text">Douglas Vinicius</span>
              </h1>
              <p className="text-gray-400 font-medium text-xl sm:text-2xl mb-5 flex items-center gap-2 flex-wrap">
                <svg className="w-5 h-5 text-accent shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                Backend · Full Stack · Blockchain
              </p>
              <p className="text-gray-400 text-base sm:text-lg max-w-xl mb-8 leading-relaxed">
                Construindo APIs, plataformas web e integrações complexas com Node.js, TypeScript, NestJS, React, AWS e foco em performance, arquitetura limpa e escalabilidade.
              </p>

              {/* Stat cards */}
              <div className="grid grid-cols-1 min-[480px]:grid-cols-3 gap-3 mb-8 w-full max-w-sm">
                <div className="stat-card px-3 py-3 text-center">
                  <div className="text-2xl font-bold text-white counter" data-target="6">0</div>
                  <div className="text-[0.7rem] sm:text-xs text-gray-500 mt-0.5 leading-tight">Anos de experiência</div>
                </div>
                <div className="stat-card px-3 py-3 text-center">
                  <div className="text-2xl font-bold text-emerald-400">+40<span className="text-lg">%</span></div>
                  <div className="text-[0.7rem] sm:text-xs text-gray-500 mt-0.5 leading-tight">Ganho de performance</div>
                </div>
                <div className="stat-card px-3 py-3 text-center">
                  <div className="text-2xl font-bold text-emerald-400">-53<span className="text-lg">%</span></div>
                  <div className="text-[0.7rem] sm:text-xs text-gray-500 mt-0.5 leading-tight">Redução de custos</div>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3">
                <a href="mailto:douglasviniciusenator@gmail.com"
                   className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-gray-950 font-semibold text-sm hover:bg-indigo-400 transition-all hover:scale-105 shadow-lg shadow-indigo-500/20">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
                  E-mail
                </a>
                <a href="https://www.linkedin.com/in/douglasvinicius1/" target="_blank" rel="noopener"
                   className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 text-gray-300 font-medium text-sm hover:border-accent hover:text-accent transition-all hover:scale-105">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  LinkedIn
                </a>
                <a href="https://github.com/linkzera" target="_blank" rel="noopener"
                   className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-700 text-gray-300 font-medium text-sm hover:border-accent hover:text-accent transition-all hover:scale-105">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
                  GitHub
                </a>
              </div>
            </div>

            {/* Right: terminal card (lg only) */}
            <div className="hidden lg:block fade-in" data-delay="2">
              <div className="terminal-card p-5">
                {/* Traffic lights */}
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="w-3 h-3 rounded-full bg-red-500/70"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/70"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/70"></span>
                  <span className="ml-3 font-mono text-xs text-gray-600">~/douglas/portfolio</span>
                </div>
                <div className="space-y-0.5">
                  <p className="terminal-line"><span className="t-prompt">❯</span> <span className="t-cmd">cat stack.json</span></p>
                  <p className="terminal-line t-comment"># principais tecnologias</p>
                  <p className="terminal-line"><span className="t-key">&quot;backend&quot;</span><span className="text-gray-500">:</span> [<span className="t-str">&quot;NestJS&quot;</span>, <span className="t-str">&quot;Fastify&quot;</span>, <span className="t-str">&quot;Node.js&quot;</span>]</p>
                  <p className="terminal-line"><span className="t-key">&quot;frontend&quot;</span><span className="text-gray-500">:</span> [<span className="t-str">&quot;React&quot;</span>, <span className="t-str">&quot;Next.js&quot;</span>, <span className="t-str">&quot;TypeScript&quot;</span>]</p>
                  <p className="terminal-line"><span className="t-key">&quot;blockchain&quot;</span><span className="text-gray-500">:</span> [<span className="t-str">&quot;Solidity&quot;</span>, <span className="t-str">&quot;Ethers.js&quot;</span>]</p>
                  <p className="terminal-line"><span className="t-key">&quot;cloud&quot;</span><span className="text-gray-500">:</span> [<span className="t-str">&quot;AWS&quot;</span>, <span className="t-str">&quot;Docker&quot;</span>]</p>
                  <p className="terminal-line mt-2"><span className="t-prompt">❯</span> <span className="t-cmd">git log --oneline --stat</span></p>
                  <p className="terminal-line"><span className="t-ok">✓</span> <span className="text-gray-300">perf: api response time</span> <span className="t-num">+40%</span></p>
                  <p className="terminal-line"><span className="t-ok">✓</span> <span className="text-gray-300">feat: reduce infra costs</span> <span className="t-num">-53%</span></p>
                  <p className="terminal-line"><span className="t-ok">✓</span> <span className="text-gray-300">feat: multi-tenant api</span></p>
                  <p className="terminal-line"><span className="t-ok">✓</span> <span className="text-gray-300">feat: smart contracts (Solidity)</span></p>
                  <p className="terminal-line mt-2"><span className="t-prompt">❯</span> <span className="cursor-blink"></span></p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="glow-divider"></div>

        {/* ══════════════════════════════════════════════
             SOBRE
        ══════════════════════════════════════════════ */}
        <section id="sobre" className="py-20">
          <div className="fade-in">
            <div className="flex items-center gap-3 mb-6">
              <span className="section-num">01</span>
              <div className="w-5 h-5 rounded-md bg-accent/15 border border-accent/25 flex items-center justify-center text-accent">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
              </div>
              <h2 className="text-2xl font-bold">Sobre</h2>
            </div>
            <div className="lg:flex gap-10 items-start">
              <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
                Desenvolvedor de software com sólida experiência em backend, full stack e blockchain.
                Histórico consistente de entregas de alto impacto — ganhos de performance superiores a{' '}
                <span className="text-white font-medium">40%</span> e redução de custos em mais de{' '}
                <span className="text-white font-medium">50%</span>. Expertise em arquitetura de software
                (DDD, TDD, Clean Architecture, Hexagonal, Event-Driven, microserviços).
                Ampla vivência com integrações complexas — CRMs, IA generativa e gateways de pagamento.
              </p>
              {/* quick-facts sidebar on lg */}
              <div className="hidden lg:flex flex-col gap-2 min-w-44 mt-1">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  Remoto / Brasil
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>
                  PT 🇧🇷 &amp; EN B1-B2
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <svg className="w-4 h-4 text-accent shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 22V12m0 0V2m0 10H2m10 0h10"/></svg>
                  Open Source
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="glow-divider"></div>

        {/* ══════════════════════════════════════════════
             EXPERIÊNCIA
        ══════════════════════════════════════════════ */}
        <section id="experiencia" className="py-20">
          <div className="fade-in">
            <div className="flex items-center gap-3 mb-10">
              <span className="section-num">02</span>
              <div className="w-5 h-5 rounded-md bg-accent/15 border border-accent/25 flex items-center justify-center text-accent">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
              </div>
              <h2 className="text-2xl font-bold">Experiência</h2>
            </div>

            <div className="relative space-y-8">
              <div aria-hidden="true" className="absolute left-[7px] sm:left-[8px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/50 via-gray-700/60 to-gray-700/20"></div>

              {/* Maestro ABM */}
              <div className="relative pl-5 sm:pl-7 fade-in" data-delay="1" data-start="2023-06" data-end="present">
                <div className="absolute left-0 top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-accent border-2 border-gray-950 shadow-lg shadow-indigo-500/40"></div>
                <div className="p-4 sm:p-5 rounded-xl bg-gray-900/40 border border-gray-800/60 hover:border-gray-700/80 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <img src="https://media.licdn.com/dms/image/v2/C4D0BAQF8ZlAj2-R7BQ/company-logo_200_200/company-logo_200_200/0/1644257804703/maestroabm_logo?e=1775088000&v=beta&t=046rQ3nM0G9GLrqiUWKXbGAv1DClpLk3t7QsOgV_eis" alt="Maestro ABM logo" className="w-6 h-6 rounded-full object-cover border border-gray-800/40" />
                        <h3 className="text-base font-semibold text-white">Maestro ABM</h3>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block"></span>
                          Atual
                        </span>
                      </div>
                      <p className="text-accent text-sm font-medium mt-0.5">Desenvolvedor Backend</p>
                    </div>
                    <div className="self-start text-left sm:text-right sm:self-auto w-full sm:w-44">
                      <span className="text-gray-500 text-xs font-mono sm:whitespace-nowrap">Jun/2023 – Atual</span>
                      <span className="consolidated-duration text-gray-300 text-xs font-mono"></span>
                      <div className="flex items-center gap-1 justify-start sm:justify-end mt-1">
                        <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
                        <span className="text-xs text-gray-600">Remoto</span>
                      </div>
                    </div>
                  </div>
                  <ul className="exp-list space-y-1.5 text-sm text-gray-400">
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-accent"></span><span className="min-w-0">API multi-tenant escalável</span></li>
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-emerald-400"></span><span className="min-w-0">Performance <span className="text-gray-200 whitespace-nowrap">+40%</span> e custos de infra <span className="text-gray-200 whitespace-nowrap">-53%</span> via DevOps</span></li>
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-violet-400"></span><span className="min-w-0">IA generativa e agentes autônomos para automação</span></li>
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-gray-800/60">
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-nest"></span>NestJS</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-ts"></span>TypeScript</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-aws"></span>AWS</span>
                  </div>
                  <div className="space-y-2 mt-4">
                    <div className="text-xs font-semibold uppercase tracking-widest text-gray-300 mb-1.5">Integrações principais</div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-stripe"></span>Stripe</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-firebase"></span>Firebase</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-metamask"></span>Metamask</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-pg"></span>PostgreSQL</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-aws"></span>AWS S3</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-openai"></span>OpenAI</span>
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-widest text-gray-300 mt-3 mb-1.5">CRMs</div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-hubspot"></span>HubSpot</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-ploomes"></span>Ploomes</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-dynamics"></span>Dynamics 365</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-pipedrive"></span>Pipedrive</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-freshsales"></span>Freshsales</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-piperun"></span>PipeRun</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-activecampaign"></span>ActiveCampaign</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-linkedin"></span>LinkedIn</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-omie"></span>Omie</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-bitrix24"></span>Bitrix24</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-tldv"></span>Tldv</span>
                      <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-mautic"></span>Mautic</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Farmie */}
              <div className="relative pl-5 sm:pl-7 fade-in" data-delay="2" data-start="2023-01" data-end="2023-06">
                <div className="absolute left-0 top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gray-700 border-2 border-gray-950"></div>
                <div className="p-4 sm:p-5 rounded-xl bg-gray-900/30 border border-gray-800/40 hover:border-gray-700/60 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <img src="https://www.farmie.io/_next/image?url=%2Flogo.png&w=256&q=75" alt="Farmie logo" className="w-6 h-6 rounded-full object-cover border border-gray-800/40 shadow-sm" />
                        <h3 className="text-base font-semibold text-white">Farmie</h3>
                      </div>
                      <p className="text-accent text-sm font-medium mt-0.5">Full Stack Blockchain</p>
                    </div>
                    <div className="self-start text-left sm:text-right sm:self-auto w-full sm:w-44">
                      <span className="text-gray-500 text-xs font-mono sm:whitespace-nowrap">Jan/2023 – Jun/2023</span>
                      <span className="consolidated-duration text-gray-300 text-xs font-mono"></span>
                      <div className="flex items-center gap-1 justify-start sm:justify-end mt-1">
                        <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
                        <span className="text-xs text-gray-600">Remoto</span>
                      </div>
                    </div>
                  </div>
                  <ul className="exp-list space-y-1.5 text-sm text-gray-400">
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-accent"></span><span className="min-w-0">Dashboard web/mobile para agronegócio</span></li>
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-accent"></span><span className="min-w-0">Gateway de pagamento e autenticação integrados</span></li>
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-violet-400"></span><span className="min-w-0">Smart contracts EVM com testes automatizados</span></li>
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-gray-800/40">
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-next"></span>Next.js</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-fastify"></span>Fastify</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-tailwind"></span>TailwindCSS</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-sol"></span>Solidity</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-hardhat"></span>Hardhat</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-stripe"></span>Stripe</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-firebase"></span>Firebase</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-eth"></span>Web3</span>
                  </div>
                </div>
              </div>

              {/* Interchains */}
              <div className="relative pl-5 sm:pl-7 fade-in" data-delay="3" data-start="2021-11" data-end="2023-01">
                <div className="absolute left-0 top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gray-700 border-2 border-gray-950"></div>
                <div className="p-4 sm:p-5 rounded-xl bg-gray-900/30 border border-gray-800/40 hover:border-gray-700/60 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <img src="https://interchains.vercel.app/icon.png" alt="Interchains logo" className="w-6 h-6 rounded-full object-cover border border-gray-800/40 shadow-sm" />
                        <h3 className="text-base font-semibold text-white">Interchains</h3>
                      </div>
                      <p className="text-accent text-sm font-medium mt-0.5">Full Stack Blockchain</p>
                    </div>
                    <div className="self-start text-left sm:text-right sm:self-auto w-full sm:w-44">
                      <span className="text-gray-500 text-xs font-mono whitespace-nowrap">Nov/2021 – Jan/2023</span>
                      <span className="consolidated-duration text-gray-300 text-xs font-mono whitespace-nowrap inline-block sm:ml-2"></span>
                      <div className="flex items-center gap-1 justify-start sm:justify-end mt-1">
                        <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
                        <span className="text-xs text-gray-600">Remoto</span>
                      </div>
                    </div>
                  </div>
                  <ul className="exp-list space-y-1.5 text-sm text-gray-400">
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-accent"></span><span className="min-w-0">Desenvolvimento frontend multi-framework</span></li>
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-accent"></span><span className="min-w-0">APIs REST com autenticação JWT e múltiplos bancos</span></li>
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-violet-400"></span><span className="min-w-0">Integração de carteiras e smart contracts para plataformas DeFi</span></li>
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-gray-800/40">
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-react"></span>React</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-next"></span>Next.js</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-angular"></span>Angular</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-fastify"></span>Fastify</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-pg"></span>PostgreSQL</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-mysql"></span>MySQL</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-firebase"></span>Firebase</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-metamask"></span>Metamask</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-eth"></span>DeFi</span>
                  </div>
                </div>
              </div>

              {/* Game Dev */}
              <div className="relative pl-5 sm:pl-7 fade-in" data-delay="4" data-start="2019-06" data-end="2021-06">
                <div className="absolute left-0 top-1.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gray-700 border-2 border-gray-950"></div>
                <div className="p-4 sm:p-5 rounded-xl bg-gray-900/30 border border-gray-800/40 hover:border-gray-700/60 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-2 mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-semibold text-white">Projeto Confidencial</h3>
                      </div>
                      <p className="text-accent text-sm font-medium mt-0.5">Full Stack · Game Dev</p>
                    </div>
                    <div className="self-start text-left sm:text-right sm:self-auto w-full sm:w-44">
                      <span className="text-gray-500 text-xs font-mono sm:whitespace-nowrap">Jun/2019 – Jun/2021</span>
                      <span className="consolidated-duration text-gray-300 text-xs font-mono"></span>
                      <div className="flex items-center gap-1 justify-start sm:justify-end mt-1">
                        <svg className="w-3 h-3 text-gray-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
                        <span className="text-xs text-gray-600">Remoto</span>
                      </div>
                    </div>
                  </div>
                  <ul className="exp-list space-y-1.5 text-sm text-gray-400">
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-yellow-400"></span><span className="min-w-0">Servidor de jogos com <span className="text-gray-200 whitespace-nowrap">500+</span> usuários ativos</span></li>
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-accent"></span><span className="min-w-0">Engine de jogo customizada com liderança de equipe</span></li>
                    <li className="flex gap-2 items-center"><span className="w-2 h-2 rounded-full shrink-0 bg-accent"></span><span className="min-w-0">Web app e aplicativo mobile com API REST integrada</span></li>
                  </ul>
                  <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-gray-800/40">
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-react"></span>React</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-react"></span>React Native</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-node"></span>Node.js</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-mysql"></span>MySQL</span>
                    <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-800/80 text-gray-400"><span className="w-2 h-2 rounded-full dot-lua"></span>Lua</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        <div className="glow-divider"></div>

        {/* ══════════════════════════════════════════════
             SKILLS
        ══════════════════════════════════════════════ */}
        <section id="skills" className="py-20">
          <div className="fade-in">
            <div className="flex items-center gap-3 mb-10">
              <span className="section-num">03</span>
              <div className="w-5 h-5 rounded-md bg-accent/15 border border-accent/25 flex items-center justify-center text-accent">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>
              </div>
              <h2 className="text-2xl font-bold">Habilidades Técnicas</h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

              <div className="p-4 rounded-xl bg-gray-900/40 border border-gray-800/60">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Linguagens</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-ts"></span>TypeScript</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-js"></span>JavaScript</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-py"></span>Python</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-go"></span>Golang</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-rs"></span>Rust</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-orange-400"></span>Java</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-sol"></span>Solidity</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/40 border border-gray-800/60">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-4 h-4 text-violet-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Frameworks</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-nest"></span>NestJS</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-yellow-400"></span>Fastify</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-react"></span>React.js</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-next"></span>Next.js</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-red-500"></span>Angular</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-sky-400"></span>Tailwind</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/40 border border-gray-800/60">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Blockchain</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-eth"></span>Ethereum</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-purple-500"></span>Polygon</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-pink-400"></span>Solana</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-green-500"></span>CELO</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-amber-400"></span>Hardhat</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-blue-300"></span>Ethers.js</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/40 border border-gray-800/60">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">DevOps &amp; Cloud</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-aws"></span>AWS EC2</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-aws"></span>AWS S3</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-aws"></span>CodePipeline</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-docker"></span>Docker</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-gray-300"></span>GitHub Actions</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/40 border border-gray-800/60">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Banco de Dados</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-pg"></span>PostgreSQL</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-blue-400"></span>MySQL</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full dot-mongo"></span>MongoDB</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-indigo-400"></span>Prisma ORM</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/40 border border-gray-800/60">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-4 h-4 text-pink-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/></svg>
                  <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Outros</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-yellow-400"></span>Firebase</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-purple-400"></span>Stripe</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-green-400"></span>OpenAI API</span>
                  <span className="skill-badge flex items-center gap-1.5 text-sm px-3 py-1 rounded-full text-gray-200"><span className="w-2 h-2 rounded-full bg-orange-400"></span>Postman</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        <div className="glow-divider"></div>

        {/* ══════════════════════════════════════════════
             PROJETOS
        ══════════════════════════════════════════════ */}
        <section id="projetos" className="py-20">
          <div className="fade-in">
            <div className="flex items-center gap-3 mb-10">
              <span className="section-num">04</span>
              <div className="w-5 h-5 rounded-md bg-accent/15 border border-accent/25 flex items-center justify-center text-accent">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5v0A5.5 5.5 0 0 0 9.5 20H13"/></svg>
              </div>
              <h2 className="text-2xl font-bold">Projetos</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">

              <a href="https://maestroabm.com/" target="_blank" rel="noopener"
                 className="project-card group block rounded-xl border border-gray-800 bg-gray-900/50 p-5">
                <div className="flex items-start justify-between mb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <img src="https://media.licdn.com/dms/image/v2/C4D0BAQF8ZlAj2-R7BQ/company-logo_200_200/company-logo_200_200/0/1644257804703/maestroabm_logo?e=1775088000&v=beta&t=046rQ3nM0G9GLrqiUWKXbGAv1DClpLk3t7QsOgV_eis" alt="Maestro logo" className="w-8 h-8 rounded-full object-cover border border-gray-800/30 shadow-sm shrink-0" />
                    <h3 className="font-semibold text-white group-hover:text-accent transition-colors">Maestro ABM</h3>
                  </div>
                  <svg className="w-4 h-4 text-gray-600 group-hover:text-accent transition-colors shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">Plataforma ABM B2B com automação de vendas por IA. API multi-tenant em NestJS, integrações AWS e CRMs.</p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">NestJS</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">TypeScript</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">AWS</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">IA Generativa</span>
                </div>
              </a>

              <a href="https://www.farmie.io/" target="_blank" rel="noopener"
                 className="project-card group block rounded-xl border border-gray-800 bg-gray-900/50 p-5">
                <div className="flex items-start justify-between mb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <img src="https://www.farmie.io/_next/image?url=%2Flogo.png&w=256&q=75" alt="Farmie logo" className="w-8 h-8 rounded-full object-cover border border-gray-800/30 shadow-sm shrink-0" />
                    <h3 className="font-semibold text-white group-hover:text-accent transition-colors">Farmie</h3>
                  </div>
                  <svg className="w-4 h-4 text-gray-600 group-hover:text-accent transition-colors shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">Plataforma Web3 para agronegócio. Dashboard full stack, smart contracts em Solidity e integração Stripe.</p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">Next.js</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">Solidity</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">Web3</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">Stripe</span>
                </div>
              </a>

              <a href="https://www.tokenizeme.co/" target="_blank" rel="noopener"
                 className="project-card group block rounded-xl border border-gray-800 bg-gray-900/50 p-5">
                <div className="flex items-start justify-between mb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <img src="https://www.tokenizeme.co/images/whoWeAre/logo.svg" alt="TokenizeMe logo" className="w-8 h-8 rounded-full object-cover border border-gray-800/30 shadow-sm shrink-0" />
                    <h3 className="font-semibold text-white group-hover:text-accent transition-colors">TokenizeMe</h3>
                  </div>
                  <svg className="w-4 h-4 text-gray-600 group-hover:text-accent transition-colors shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">Tokenização de ativos reais. Interfaces Web3, integração com Metamask e smart contracts EVM.</p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">React.js</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">Ethereum</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">Metamask</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">DeFi</span>
                </div>
              </a>

              <a href="https://www.vinhosdobrasil.com/" target="_blank" rel="noopener"
                 className="project-card group block rounded-xl border border-gray-800 bg-gray-900/50 p-5">
                <div className="flex items-start justify-between mb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <img src="https://www.vinhosdobrasil.com/static/media/logo.656f7843954abbb35d49.png" alt="Origem RS logo" className="w-8 h-8 rounded-full object-cover border border-gray-800/30 shadow-sm shrink-0" />
                    <h3 className="font-semibold text-white group-hover:text-accent transition-colors">Origem RS</h3>
                  </div>
                  <svg className="w-4 h-4 text-gray-600 group-hover:text-accent transition-colors shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">Plataforma de vinhos gaúchos com rastreabilidade blockchain, e-commerce e experiência para o consumidor.</p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">Full Stack</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">Blockchain</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-gray-800 text-gray-400">E-commerce</span>
                </div>
              </a>

            </div>
          </div>
        </section>

        <div className="glow-divider"></div>

        {/* ══════════════════════════════════════════════
             EDUCAÇÃO
        ══════════════════════════════════════════════ */}
        <section id="educacao" className="py-20">
          <div className="fade-in">
            <div className="flex items-center gap-3 mb-8">
              <span className="section-num">05</span>
              <div className="w-5 h-5 rounded-md bg-accent/15 border border-accent/25 flex items-center justify-center text-accent">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </div>
              <h2 className="text-2xl font-bold">Educação</h2>
            </div>
            <div className="flex items-start gap-4 p-5 rounded-xl border border-gray-800 bg-gray-900/40 max-w-lg">
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </div>
              <div>
                <h3 className="font-semibold text-white">Universidade Estácio de Sá</h3>
                <p className="text-accent text-sm mt-0.5">Tecnólogo em Análise e Desenvolvimento de Sistemas</p>
                <p className="text-gray-500 text-sm mt-1 flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
                  Nov/2021 – Abr/2024 · Concluído
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* ══════════════════════════════════════════════
           FOOTER
      ══════════════════════════════════════════════ */}
      <footer className="border-t border-gray-800/60 mt-4">
        <div className="glow-divider"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-accent/15 border border-accent/25 flex items-center justify-center text-accent text-xs font-bold">DV</span>
            <p>© <span id="current-year">2026</span> Douglas Vinicius · Remoto / Brasil</p>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-gray-600">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>
              PT 🇧🇷 · EN B1-B2
            </span>
            <a href="mailto:douglasviniciusenator@gmail.com" className="hover:text-accent transition-colors">E-mail</a>
            <a href="https://www.linkedin.com/in/douglasvinicius1/" target="_blank" rel="noopener" className="hover:text-accent transition-colors">LinkedIn</a>
            <a href="https://github.com/linkzera" target="_blank" rel="noopener" className="hover:text-accent transition-colors">GitHub</a>
          </div>
        </div>
      </footer>

      {/* Mobile bottom bar */}
      <div className="mobile-bar">
        <a
          href="mailto:douglasviniciusenator@gmail.com"
          className="mobile-bar-item"
          data-redirect-message="Abrindo o cliente de e-mail"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
          E-mail
        </a>
        <a
          href="https://www.linkedin.com/in/douglasvinicius1/"
          target="_blank"
          rel="noopener"
          className="mobile-bar-item"
          data-redirect-message="Abrindo o LinkedIn"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
          LinkedIn
        </a>
        <a
          href="https://github.com/linkzera"
          target="_blank"
          rel="noopener"
          className="mobile-bar-item"
          data-redirect-message="Abrindo o GitHub"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
          GitHub
        </a>
        <button
          id="mobile-menu-toggle"
          type="button"
          aria-label="Abrir menu"
          className="mobile-bar-item"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          Menu
        </button>
      </div>

      <div id="redirect-toast" className="glass-toast" role="status" aria-live="polite">
        <span data-toast-text>Você será redirecionado...</span>
        <div className="glass-toast-actions">
          <button type="button" data-toast-confirm className="glass-toast-btn">
            Confirmar
          </button>
        </div>
      </div>

      {/* Scroll to top */}
      <button id="scroll-top" aria-label="Voltar ao topo">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M18 15l-6-6-6 6"/></svg>
      </button>

      <SiteScripts />
    </>
  )
}
