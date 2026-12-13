'use client'

import { contactLinks } from '../../../data/home/contacts'
import { useLocale } from '../../i18n/LocaleProvider'

export default function FooterSection() {
  const { dicionario } = useLocale()

  return (
    <>
      <footer className="border-t border-line mt-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-baseline gap-2 text-sm text-paper-faint">
            <span className="font-serif text-base tracking-tight text-paper">
              douglas vinicius<span className="text-accent">.</span>
            </span>
            <span aria-hidden="true" className="text-paper-faint">—</span>
            <p>© <span id="current-year">2026</span></p>
          </div>
          <address className="not-italic flex items-center gap-6 font-mono text-xs text-paper-faint">
            {contactLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener' : undefined}
                className="hover:text-paper transition-colors"
              >
                {dicionario.rodape.labelsContato[link.id]}
              </a>
            ))}
          </address>
        </div>
      </footer>

      <div className="mobile-bar">
        {contactLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            className="mobile-bar-item"
            data-redirect-message={dicionario.rodape.mensagensRedirect[link.id]}
          >
            {link.mobileIcon}
            {dicionario.rodape.labelsContato[link.id]}
          </a>
        ))}
        <button id="mobile-menu-toggle" type="button" aria-label={dicionario.rodape.abrirMenu} className="mobile-bar-item">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
          {dicionario.rodape.menu}
        </button>
      </div>

      <div id="redirect-toast" className="glass-toast" role="status" aria-live="polite">
        <span data-toast-text>{dicionario.rodape.toastTexto}</span>
        <div className="glass-toast-actions">
          <button type="button" data-toast-confirm className="glass-toast-btn">
            {dicionario.rodape.toastBotao}
          </button>
        </div>
      </div>

      <button id="scroll-top" aria-label={dicionario.rodape.voltarAoTopo}>
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </>
  )
}
