import { render, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import SiteScripts from 'app/components/SiteScripts'

const setupDom = () => {
  document.body.innerHTML = `
    <div id="current-year"></div>
    <button id="scroll-top" type="button"></button>
    <nav>
      <a class="nav-link" href="#section-one"></a>
    </nav>
    <main>
      <section id="section-one"></section>
    </main>
    <button id="menu-btn" type="button"></button>
    <button id="mobile-menu-toggle" type="button"></button>
    <div id="mobile-menu">
      <span id="bar1"></span>
      <span id="bar2"></span>
      <span id="bar3"></span>
    </div>
    <a class="mobile-nav-link" href="#section-one"></a>
    <div class="fade-in"></div>
    <div class="counter" data-target="10"></div>
    <div id="redirect-toast">
      <span data-toast-text></span>
      <button data-toast-confirm type="button">Confirmar</button>
    </div>
    <a
      id="redirect-link"
      href="https://example.com/"
      data-redirect-message="Mensagem de teste"
      target="_blank"
    >
      Redirecionar
    </a>
    <div class="consolidated-duration" data-start="2019-01" data-end="2020-01"></div>
  `
}

class MockIntersectionObserver {
  readonly root = null
  readonly rootMargin = ''
  readonly thresholds: ReadonlyArray<number> = []
  observe = jest.fn()
  unobserve = jest.fn()
  disconnect = jest.fn()
  takeRecords = jest.fn()

  constructor(public callback: IntersectionObserverCallback) {}
}

describe('SiteScripts', () => {
  const originalIntersectionObserver = window.IntersectionObserver

  beforeAll(() => {
    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      value: MockIntersectionObserver as unknown as typeof IntersectionObserver,
    })
  })

  afterAll(() => {
    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      value: originalIntersectionObserver,
    })
  })

  beforeEach(() => {
    setupDom()
    window.scrollTo = jest.fn()
    window.open = jest.fn()
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it('updates the footer year and shows the redirect toast', async () => {
    const user = userEvent.setup()
    render(<SiteScripts />)

    const yearEl = document.getElementById('current-year')
    await waitFor(() => expect(yearEl).toHaveTextContent(String(new Date().getFullYear())))

    const toast = document.getElementById('redirect-toast')
    const redirectLink = document.getElementById('redirect-link')
    expect(redirectLink).not.toBeNull()
    if (!redirectLink) {
      return
    }

    await user.click(redirectLink)
    expect(toast).toHaveClass('visible')
    expect(toast?.querySelector('[data-toast-text]')).toHaveTextContent('Mensagem de teste')
  })
})
