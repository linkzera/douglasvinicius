// Fallback analytics for static site
// - Designed as a lightweight, replaceable shim for Vercel Analytics / Speed Insights
// - To replace with official Vercel packages, migrate to Next.js and use @vercel/analytics/next and @vercel/speed-insights/next

(function(){
  if (window.__VERCEL_ANALYTICS_INSTALLED) return;
  window.__VERCEL_ANALYTICS_INSTALLED = true;

  const cfg = {
    // Optionally set an endpoint to collect pageviews (serverless endpoint / analytics proxy)
    endpoint: null // e.g. 'https://example.com/collect'
  };

  function send(data) {
    try {
      if (cfg.endpoint && navigator.sendBeacon) {
        const payload = JSON.stringify(data);
        navigator.sendBeacon(cfg.endpoint, payload);
        return;
      }
    } catch (e) {
      // ignore
    }
    // Fallback: log to console (visible in deploy logs or browser console)
    console.log('[vercel-analytics-fallback]', data);
  }

  function pageview() {
    const data = {
      url: location.pathname + location.search + location.hash,
      title: document.title,
      ts: Date.now(),
      ref: document.referrer || null
    };
    send({ type: 'pageview', ...data });
  }

  // Initial view
  pageview();

  // SPA navigation handlers
  window.addEventListener('hashchange', pageview, true);
  window.addEventListener('popstate', pageview, true);

  // Expose interface for future replacement
  window.__VERCEL_ANALYTICS = {
    pageview,
    configure: (options) => Object.assign(cfg, options || {})
  };
})();
