Performance monitoring and tests

This repository includes a template for running Playwright + Lighthouse CI performance checks in PRs and on a nightly cron.

Files added:
- .lhci.yml — Lighthouse CI configuration with assertions (LCP <= 2500ms, performance score >= 80%)
- playwright.config.ts — Playwright config for running basic performance tests
- scripts/run-playwright-perf.js — example script to collect basic web vitals (LCP / FCP)
- tests/perf.spec.ts — example Playwright test that asserts LCP < 2500ms
- .github/workflows/perf.yml — GitHub Actions workflow to run LHCI on PRs and nightly
- package.json — new npm scripts: test:perf and test:perf:local

Running locally
1. Install dev dependencies: npm ci
2. Start your app locally: npm run dev (default at http://localhost:3000)
3. Run the Playwright-based collector: TARGET_URL=http://localhost:3000 npm run test:perf:local
4. Run Lighthouse CI (uses .lhci.yml assertions): TARGET_URL=http://localhost:3000 npm run test:perf

CI / PR integration
- The workflow expects an environment variable TARGET_URL that points to the deployed preview URL for the PR (for Vercel preview deployments) or to a staging/production URL for cron runs.
- To wire this with Vercel preview deployments, you can use a step that deploys (or queries) Vercel and exports the preview URL into TARGET_URL. Example (add before the "Run Lighthouse CI" step):

  - name: Get Vercel preview URL
    uses: amondnet/vercel-action@v20
    with:
      vercel-token: ${{ secrets.VERCEL_TOKEN }}
      vercel-args: --confirm
    id: vercel

  - name: Set TARGET_URL from Vercel
    run: echo "TARGET_URL=https://${{ steps.vercel.outputs.preview-url }}" >> $GITHUB_ENV

- Alternatively, configure a repository secret PERF_TARGET_URL (for cron runs) and set TARGET_URL from that secret.

Vercel Analytics / Speed Insights
- @vercel/analytics and @vercel/speed-insights were removed when the site migrated to GitHub Pages (their runtime endpoints only exist on the Vercel platform, so they would just 404).
- If you need analytics on GitHub Pages, use a host-agnostic option (for example Google Analytics, Plausible or GoatCounter) added directly in `app/layout.tsx`.

Alerts and dashboard minimum
- Lighthouse CI will fail the workflow if assertions in .lhci.yml are violated (LCP > 2500ms or performance score < 80%).
- For Vercel, enable Analytics and configure alerting channels (Slack, Email) in the Vercel project settings.

Opening the PR
- A branch named perf/monitoring was created with the configuration and example tests. Create a PR from that branch to integrate.

Notes and next steps
- You may want to tune assertions in .lhci.yml for your app and add different URLs for mobile/desktop.
- Consider using a dedicated LHCI server or uploading reports to persistent storage; currently lhci autorun uploads to temporary public storage by default.
