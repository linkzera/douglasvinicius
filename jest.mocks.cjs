// Mock next/dynamic so dynamic(() => import('./X')) returns the component synchronously in tests
module.exports = {
  'next/dynamic': (factory) => {
    const result = factory()
    if (result && typeof result.then === 'function') {
      let Comp = null
      result.then((m) => { Comp = m.default || m })
      return () => (Comp ? Comp : null)
    }

    const Comp = result && (result.default || result)
    return () => Comp ? Comp : null
  }
}
