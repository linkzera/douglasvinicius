import { useEffect } from 'react'

const FADE_THRESHOLD = 0.08
const SECTION_ROOT_MARGIN = '-40% 0px -50% 0px'

export function useLayoutScripts() {
  useEffect(() => {
    // 1. Footer year
    const yearEl = document.getElementById('current-year')
    if (yearEl) yearEl.textContent = String(new Date().getFullYear())

    // 2. Fade-in on scroll
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: FADE_THRESHOLD }
    )
    document.querySelectorAll('.fade-in').forEach((el) => fadeObserver.observe(el))

    // 3. Active nav state
    const sections = document.querySelectorAll('main section[id]')
    const navLinks = document.querySelectorAll('.nav-link')
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => link.classList.remove('active'))
            const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`)
            if (active) active.classList.add('active')
          }
        })
      },
      { rootMargin: SECTION_ROOT_MARGIN }
    )
    sections.forEach((section) => sectionObserver.observe(section))

    // 4. Scroll to top button
    const scrollBtn = document.getElementById('scroll-top')
    const handleScroll = () => {
      scrollBtn?.classList.toggle('show', window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    const handleScrollClick = () => window.scrollTo({ top: 0, behavior: 'smooth' })
    scrollBtn?.addEventListener('click', handleScrollClick)

    // 5 & 6. Mobile menu and link handling
    const menuBtn = document.getElementById('menu-btn')
    const mobileMenu = document.getElementById('mobile-menu')
    const bar1 = document.getElementById('bar1')
    const bar2 = document.getElementById('bar2')
    const bar3 = document.getElementById('bar3')
    let menuOpen = false

    const toggleMenu = () => {
      menuOpen = !menuOpen
      mobileMenu?.classList.toggle('open', menuOpen)
      if (bar1) bar1.style.transform = menuOpen ? 'translateY(8px) rotate(45deg)' : ''
      if (bar2) bar2.style.opacity = menuOpen ? '0' : '1'
      if (bar3) bar3.style.transform = menuOpen ? 'translateY(-8px) rotate(-45deg)' : ''
    }

    menuBtn?.addEventListener('click', toggleMenu)
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle')
    mobileMenuToggle?.addEventListener('click', toggleMenu)

    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link')
    const closeMenu = () => {
      menuOpen = false
      mobileMenu?.classList.remove('open')
      if (bar1) bar1.style.transform = ''
      if (bar2) bar2.style.opacity = '1'
      if (bar3) bar3.style.transform = ''
    }
    mobileNavLinks.forEach((link) => link.addEventListener('click', closeMenu))

    return () => {
      fadeObserver.disconnect()
      sectionObserver.disconnect()
      window.removeEventListener('scroll', handleScroll)
      scrollBtn?.removeEventListener('click', handleScrollClick)
      menuBtn?.removeEventListener('click', toggleMenu)
      mobileMenuToggle?.removeEventListener('click', toggleMenu)
      mobileNavLinks.forEach((link) => link.removeEventListener('click', closeMenu))
    }
  }, [])
}
