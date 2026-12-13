import { useEffect } from 'react'

const _COUNTER_INTERVAL_MS = 40
const COUNTER_STEPS = 30

export function useCountersAndDurations() {
  useEffect(() => {
    const rafMap = new Map<Element, number>()

    function animateCounter(el: Element) {
      const target = parseInt((el as HTMLElement).dataset.target || '0', 10)
      let current = 0
      const step = Math.max(1, Math.ceil(target / COUNTER_STEPS))

      function tick() {
        current = Math.min(current + step, target)
        el.textContent = `${current}+`
        if (current < target) {
          const id = window.requestAnimationFrame(tick)
          rafMap.set(el, id)
        } else {
          rafMap.delete(el)
        }
      }

      const id = window.requestAnimationFrame(tick)
      rafMap.set(el, id)
    }

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target)
            counterObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.5 }
    )

    document.querySelectorAll('.counter').forEach((el) => counterObserver.observe(el))

    function parseYMD(value: string | null): Date | null {
      if (!value) return null
      const normalized = value.toLowerCase()
      if (normalized === 'present' || normalized === 'atual') return new Date()
      const parts = value.split('-')
      if (parts.length !== 2) return null
      const year = parseInt(parts[0], 10)
      const month = parseInt(parts[1], 10) - 1
      if (Number.isNaN(year) || Number.isNaN(month)) return null
      return new Date(year, month, 1)
    }

    function fmt(totalMonths: number): string {
      const lang = (document.documentElement.lang || '').toLowerCase()
      const yearSuffix = lang.startsWith('en') ? 'y' : 'a'
      const years = Math.floor(totalMonths / 12)
      const months = totalMonths % 12
      let result = ''
      if (years > 0) result += `${years}${yearSuffix}`
      if (months > 0) result += `${result ? ' ' : ''}${months}m`
      return result || '0m'
    }

    function computeFor(el: Element) {
      const wrapper = el.closest('[data-start]')
      if (!wrapper) return
      const start = parseYMD(wrapper.getAttribute('data-start'))
      const end = parseYMD(wrapper.getAttribute('data-end'))
      if (!start || !end) return
      const months =
        (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth())
      el.textContent = fmt(Math.max(0, months))
    }

    function updateAllDurations() {
      document.querySelectorAll('.consolidated-duration').forEach((el) => {
        computeFor(el)
        el.classList.add('block', 'mt-0.5', 'sm:inline-block', 'sm:ml-2', 'sm:align-middle')
      })
    }

    updateAllDurations()

    const langObserver =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => {
            updateAllDurations()
          })
        : null

    langObserver?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang'],
    })

    return () => {
      // cancel any pending rAFs started for counters
      rafMap.forEach((id) => {
        if (typeof id === 'number') window.cancelAnimationFrame(id)
      })
      rafMap.clear()
      counterObserver.disconnect()
      langObserver?.disconnect()
    }
  }, [])
}

