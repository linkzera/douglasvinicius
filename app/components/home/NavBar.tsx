'use client'

import { navItems } from '../../../data/home/navigation'
import { contactLinks } from '../../../data/home/contacts'
import { useLocale } from '../../i18n/LocaleProvider'
import LocaleSwitch from './LocaleSwitch'

export default function NavBar() {
  const { dicionario } = useLocale()

  return (
    <nav aria-label={dicionario.nav.rotulo} className="fixed top-0 inset-x-0 z-50 bg-ink/85 backdrop-blur-md border-b border-line-soft">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="group flex items-baseline gap-1">
          <span className="font-serif text-lg tracking-tight text-paper group-hover:text-accent transition-colors">
            douglas vinicius
          </span>
          <span aria-hidden="true" className="text-accent">.</span>
        </a>
        <ul className="hidden sm:flex gap-7 text-sm font-medium text-paper-dim">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={item.href} className="nav-link hover:text-paper transition-colors">
                {dicionario.nav.itens[item.id]}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <LocaleSwitch className="hidden sm:flex" />
          <a
            href={contactLinks[0].href}
            className="hidden sm:inline-flex items-center text-sm px-4 py-1.5 rounded-md bg-accent text-ink font-semibold hover:bg-accent-bright transition-colors"
          >
            {dicionario.nav.contato}
          </a>
          <button
            id="menu-btn"
            className="sm:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-md hover:bg-ink-raise transition-colors"
            aria-label={dicionario.nav.menu}
          >
            <span className="block w-5 h-0.5 bg-paper-dim transition-all duration-300" id="bar1"></span>
            <span className="block w-5 h-0.5 bg-paper-dim transition-all duration-300" id="bar2"></span>
            <span className="block w-4 h-0.5 bg-paper-dim transition-all duration-300" id="bar3"></span>
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="sm:hidden border-t border-line-soft bg-ink/95">
        <ul className="flex flex-col px-4 py-3 gap-1 text-sm font-medium text-paper-dim">
          {navItems.map((item) => (
            <li key={`${item.id}-mobile`}>
              <a
                href={item.href}
                className="mobile-nav-link flex items-center gap-3 py-2.5 px-2 -mx-2 rounded-md hover:bg-ink-raise hover:text-paper transition-colors"
              >
                <span className="text-accent w-5 flex justify-center">{item.mobileIcon}</span>
                {dicionario.nav.itens[item.id]}
              </a>
            </li>
          ))}
          <li className="mt-2 border-t border-line-soft pt-3">
            <a
              href={contactLinks[0].href}
              className="flex items-center gap-3 py-2.5 px-2 -mx-2 rounded-md text-accent hover:bg-ink-raise hover:text-accent-bright transition-colors"
            >
              <span className="w-5 flex justify-center">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m2 7 10 7 10-7" />
                </svg>
              </span>
              {dicionario.nav.contato}
            </a>
          </li>
          <li className="mt-2 border-t border-line-soft pt-3">
            <LocaleSwitch className="px-2" />
          </li>
        </ul>
      </div>
    </nav>
  )
}
