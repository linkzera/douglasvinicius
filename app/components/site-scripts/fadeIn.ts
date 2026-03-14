export type ScrollFadeInOptions = {
  selector?: string
  visibleClass?: string
  threshold?: number
}

export function registerScrollFadeIns(options: ScrollFadeInOptions = {}) {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return () => {}
  }

  const { selector = '.fade-in', visibleClass = 'visible', threshold = 0.08 } = options

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(visibleClass)
        }
      })
    },
    { threshold }
  )

  document.querySelectorAll(selector).forEach((element) => observer.observe(element))

  return () => observer.disconnect()
}
