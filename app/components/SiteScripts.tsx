'use client'

import { useEffect } from 'react'

export default function SiteScripts() {
  useEffect(() => {
    // 1. Footer year
    const yearEl = document.getElementById('current-year')
    if (yearEl) yearEl.textContent = String(new Date().getFullYear())

    // 2. Fade-in on scroll
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))

    // 3. Active nav state
    const sections = document.querySelectorAll('main section[id]')
    const navLinks = document.querySelectorAll('.nav-link')
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove('active'))
            const active = document.querySelector(`.nav-link[href="#${e.target.id}"]`)
            if (active) active.classList.add('active')
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px' }
    )
    sections.forEach((s) => sectionObserver.observe(s))

    // 4. Scroll to top button
    const scrollBtn = document.getElementById('scroll-top')
    const handleScroll = () => {
      scrollBtn?.classList.toggle('show', window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    const handleScrollClick = () => window.scrollTo({ top: 0, behavior: 'smooth' })
    scrollBtn?.addEventListener('click', handleScrollClick)

    // 5. Mobile menu toggle
    const menuBtn = document.getElementById('menu-btn')
    const mobileMenu = document.getElementById('mobile-menu')
    const bar1 = document.getElementById('bar1')
    const bar2 = document.getElementById('bar2')
    const bar3 = document.getElementById('bar3')
    let menuOpen = false

    const handleMenuClick = () => {
      menuOpen = !menuOpen
      mobileMenu?.classList.toggle('open', menuOpen)
      if (bar1) bar1.style.transform = menuOpen ? 'translateY(8px) rotate(45deg)' : ''
      if (bar2) bar2.style.opacity = menuOpen ? '0' : '1'
      if (bar3) bar3.style.transform = menuOpen ? 'translateY(-8px) rotate(-45deg)' : ''
    }
    menuBtn?.addEventListener('click', handleMenuClick)
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle')
    mobileMenuToggle?.addEventListener('click', handleMenuClick)

    // 6. Mobile nav links close menu
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link')
    const closeMenu = () => {
      menuOpen = false
      mobileMenu?.classList.remove('open')
      if (bar1) bar1.style.transform = ''
      if (bar2) bar2.style.opacity = '1'
      if (bar3) bar3.style.transform = ''
    }
    mobileNavLinks.forEach((l) => l.addEventListener('click', closeMenu))

    const redirectToast = document.getElementById('redirect-toast')
    const toastText = redirectToast?.querySelector('[data-toast-text]')
    const confirmButton = redirectToast?.querySelector<HTMLButtonElement>('[data-toast-confirm]')
    let toastTimeout: number | undefined
    let pendingLink: HTMLAnchorElement | null = null

    const hideToast = () => {
      redirectToast?.classList.remove('visible')
      pendingLink = null
    }

    const showRedirectToast = (message: string, anchor: HTMLAnchorElement) => {
      if (!redirectToast || !toastText || !confirmButton) return
      pendingLink = anchor
      toastText.textContent = message
      redirectToast.classList.add('visible')
      if (toastTimeout) window.clearTimeout(toastTimeout)
      toastTimeout = window.setTimeout(hideToast, 3000)
    }

    const handleConfirmClick = () => {
      if (!pendingLink) return
      const href = pendingLink.href
      if (!href) return
      hideToast()
      if (pendingLink.target && pendingLink.target !== '_self') {
        window.open(href, pendingLink.target)
      } else {
        window.location.assign(href)
      }
    }

    const redirectLinks = document.querySelectorAll<HTMLAnchorElement>('[data-redirect-message]')
    const handleRedirectClick = (event: MouseEvent) => {
      const anchor = event.currentTarget as HTMLAnchorElement
      event.preventDefault()
      showRedirectToast(anchor.dataset.redirectMessage || 'Você será redirecionado em breve.', anchor)
    }
    redirectLinks.forEach((link) => link.addEventListener('click', handleRedirectClick))
    confirmButton?.addEventListener('click', handleConfirmClick)

    // 7. Animated counter
    function animateCounter(el: Element) {
      const target = parseInt((el as HTMLElement).dataset.target || '0')
      let current = 0
      const step = Math.ceil(target / 30)
      const interval = setInterval(() => {
        current = Math.min(current + step, target)
        el.textContent = current + '+'
        if (current >= target) clearInterval(interval)
      }, 40)
    }
    const counterObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animateCounter(e.target)
            counterObserver.unobserve(e.target)
          }
        }),
      { threshold: 0.5 }
    )
    document.querySelectorAll('.counter').forEach((el) => counterObserver.observe(el))

    // 8. Compute consolidated durations from data-start/data-end
    function parseYMD(v: string | null): Date | null {
      if (!v) return null
      if (v.toLowerCase() === 'present' || v.toLowerCase() === 'atual') return new Date()
      const parts = v.split('-')
      if (parts.length !== 2) return null
      const y = parseInt(parts[0], 10)
      const m = parseInt(parts[1], 10) - 1
      return new Date(y, m, 1)
    }
    function fmt(m: number): string {
      const years = Math.floor(m / 12)
      const months = m % 12
      let out = ''
      if (years > 0) out += years + 'a'
      if (months > 0) out += (out ? ' ' : '') + months + 'm'
      return out || '0m'
    }
    function computeFor(el: Element) {
      const wrapper = el.closest('[data-start]')
      if (!wrapper) return
      const s = wrapper.getAttribute('data-start')
      const e = wrapper.getAttribute('data-end')
      const start = parseYMD(s)
      const end = parseYMD(e)
      if (!start || !end) return
      const months =
        (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth())
      el.textContent = fmt(Math.max(0, months))
    }
    document.querySelectorAll('.consolidated-duration').forEach((el) => {
      computeFor(el)
      // Normalize spacing and layout classes so date + duration are visually consistent
      // Tailwind classes below are present so they get included in the final CSS build
      el.classList.add('block', 'mt-0.5', 'sm:inline-block', 'sm:ml-2', 'sm:align-middle')
    })

    return () => {
      observer.disconnect()
      sectionObserver.disconnect()
      counterObserver.disconnect()
      window.removeEventListener('scroll', handleScroll)
      scrollBtn?.removeEventListener('click', handleScrollClick)
      menuBtn?.removeEventListener('click', handleMenuClick)
      mobileMenuToggle?.removeEventListener('click', handleMenuClick)
      mobileNavLinks.forEach((l) => l.removeEventListener('click', closeMenu))
      redirectLinks.forEach((link) => link.removeEventListener('click', handleRedirectClick))
      confirmButton?.removeEventListener('click', handleConfirmClick)
      if (toastTimeout) window.clearTimeout(toastTimeout)
    }
  }, [])

  return null
}
