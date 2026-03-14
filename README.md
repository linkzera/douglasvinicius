# Test workflow

Run `npm run lint` to validate the code (Jest globals are already whitelisted in `eslint.config.js`), then `npm run test` to execute the Jest suite and its page-level, section and script specs. Append `:coverage` (`npm run test:coverage`) to generate coverage reports with the same Jest configuration, which now scans the entire `tests/` folder.

Playwright powers the end-to-end checks under `tests/e2e`. Start them via `npm run test:e2e`, which launches the dev server on `127.0.0.1:3000` (the Playwright config uses that host and port). The Next.js config also lists `http://127.0.0.1:3000` in `allowedDevOrigins`, so Playwright can interact with the running app safely.

To run the suite split into 5 parallel shards (CI-friendly):

- Locally: SHARD_INDEX=0 SHARD_COUNT=5 npm run test:e2e:sharded
- Or run a single shard directly: node scripts/run-e2e-shards.js (uses SHARD_INDEX and SHARD_COUNT envs; defaults to 0/5)

These commands run entirely locally; no extra setup is required beyond the standard `npm install` from the repository root.

---

## Performance / Caching QA

This change adds explicit Cache-Control headers for static assets and the HTML responses. Key checks after deployment (replace with your deployment URL):

- Verify immutable long caching for versioned assets and framework runtime:
  - curl -I https://<YOUR_URL>/_next/static/<file>
  - Expect: Cache-Control: public, max-age=31536000, immutable

- Verify CDN TTL for HTML (SSR/SSG pages):
  - curl -I https://<YOUR_URL>/
  - Expect: Cache-Control: public, max-age=0, s-maxage=3600, stale-while-revalidate=59

Rationale: Versioned assets (files under /_next/static and assets with extensions) are safe to cache for the long term using 'immutable'. HTML needs a short CDN TTL (s-maxage) so we can serve fresh content reasonably often while still benefiting from CDN caching.

If you use Vercel, `vercel.json` was added to enforce headers at the edge. Otherwise Next's headers in `next.config.ts` provide the same rules when deployed to other platforms.
