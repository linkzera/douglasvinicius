export type AnimatedCounterOptions = {
  selector?: string
  threshold?: number
  suffix?: string
  stepCount?: number
  intervalMs?: number
}

export function registerAnimatedCounters(options: AnimatedCounterOptions = {}) {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return () => {}
  }

  const {
    selector = '.counter',
    threshold = 0.5,
    suffix = '+',
    stepCount = 30,
    intervalMs = 40,
  } = options

  const cancels = new Map<Element, () => void>()

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cancel = animate(entry.target as HTMLElement, { suffix, stepCount, intervalMs })
          if (cancel) cancels.set(entry.target, cancel)
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold }
  )

  document.querySelectorAll(selector).forEach((element) => observer.observe(element))

  return () => {
    // cancel any pending animations
    cancels.forEach((fn) => fn())
    cancels.clear()
    observer.disconnect()
  }
}


type AnimateOptions = Pick<AnimatedCounterOptions, 'suffix' | 'stepCount' | 'intervalMs'>

function animate(element: HTMLElement, options: AnimateOptions) {
  const raw = parseInt(element.dataset.target ?? '0', 10)
  const amount = Number.isNaN(raw) ? 0 : raw
  if (amount <= 0) {
    element.textContent = element.dataset.target ?? '0'
    return () => {}
  }

  const step = Math.max(1, Math.ceil(amount / (options.stepCount ?? 30)))
  let current = 0

  // use requestAnimationFrame to avoid blocking long intervals on the main thread
  let rafId: number | null = null
  function tick() {
    current = Math.min(current + step, amount)
    element.textContent = `${current}${options.suffix ?? ''}`
    if (current < amount) {
      rafId = window.requestAnimationFrame(tick)
    } else if (rafId !== null) {
      rafId = null
    }
  }

  rafId = window.requestAnimationFrame(tick)

  return () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId)
      rafId = null
    }
  }
}
