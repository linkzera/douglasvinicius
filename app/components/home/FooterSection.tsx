import { contactLinks } from '../../../data/home/contacts'

export default function FooterSection() {
  return (
    <>
      <footer className="border-t border-gray-800/60 mt-4">
        <div className="glow-divider"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-accent/15 border border-accent/25 flex items-center justify-center text-accent text-xs font-bold">
              DV
            </span>
            <p>
              © <span id="current-year">2026</span> Douglas Vinicius · Remoto / Brasil
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            {contactLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener' : undefined}
                className="hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <div className="mobile-bar">
        {contactLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            className="mobile-bar-item"
            data-redirect-message={link.redirectMessage}
          >
            {link.mobileIcon}
            {link.label}
          </a>
        ))}
        <button id="mobile-menu-toggle" type="button" aria-label="Abrir menu" className="mobile-bar-item">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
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

      <button id="scroll-top" aria-label="Voltar ao topo">
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path d="M18 15l-6-6-6 6" />
        </svg>
      </button>
    </>
  )
}
