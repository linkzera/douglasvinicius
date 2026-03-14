// Mock next/dynamic so dynamic(() => import('./X')) returns the component synchronously in tests
module.exports = {
  'next/dynamic': (factory) => {
    // If factory is a function that returns a promise-like module, attempt to require the resolved module
    const result = factory()
    // If it's a promise, return a component wrapper that renders null until resolved (but tests need sync), so try to extract default
    if (result && typeof result.then === 'function') {
      let Comp = null
      result.then((m) => { Comp = m.default || m })
      return () => (Comp ? Comp : null)
    }

    // If factory returned synchronously (e.g. jest mock), return it directly
    const Comp = result && (result.default || result)
    return () => Comp ? Comp : null
  }
}
