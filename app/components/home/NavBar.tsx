import { navItems } from '../../../data/home/navigation'
import { contactLinks } from '../../../data/home/contacts'

export default function NavBar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-gray-950/80 backdrop-blur border-b border-gray-800/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <span className="w-7 h-7 rounded-lg bg-accent/20 border border-accent/30 flex items-center justify-center text-accent text-xs font-bold group-hover:bg-accent/30 transition-colors">
            DV
          </span>
          <span className="hidden sm:block text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
            douglasvinicius
          </span>
        </a>
        <ul className="hidden sm:flex gap-6 text-sm font-medium text-gray-400">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={item.href} className="nav-link hover:text-white transition-colors">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={contactLinks[0].href}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/30 text-accent hover:bg-accent/20 transition-colors font-medium"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m2 7 10 7 10-7" />
            </svg>
            Contato
          </a>
          <button
            id="menu-btn"
            className="sm:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 rounded-lg hover:bg-gray-800 transition-colors"
            aria-label="Menu"
          >
            <span className="block w-5 h-0.5 bg-gray-300 transition-all duration-300" id="bar1"></span>
            <span className="block w-5 h-0.5 bg-gray-300 transition-all duration-300" id="bar2"></span>
            <span className="block w-4 h-0.5 bg-gray-300 transition-all duration-300" id="bar3"></span>
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="sm:hidden border-t border-gray-800/80 bg-gray-950/98">
        <ul className="flex flex-col px-4 py-2 gap-0.5 text-sm font-medium text-gray-400">
          {navItems.map((item) => (
            <li key={`${item.id}-mobile`}>
              <a href={item.href} className="mobile-nav-link flex items-center gap-3 py-2.5 hover:text-white transition-colors">
                <span className="w-6 h-6 rounded-md bg-gray-800 flex items-center justify-center text-accent">
                  {item.mobileIcon}
                </span>
                {item.label}
              </a>
            </li>
          ))}
          <li className="pt-2 border-t border-gray-800 mt-1">
            <a
              href={contactLinks[0].href}
              className="flex items-center gap-3 py-2.5 text-accent hover:text-indigo-300 transition-colors"
            >
              <span className="w-6 h-6 rounded-md bg-accent/10 border border-accent/20 flex items-center justify-center">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m2 7 10 7 10-7" />
                </svg>
              </span>
              Contato
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
