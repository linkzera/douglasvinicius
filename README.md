# Test workflow

Run `npm run lint` to validate the code (Jest globals are already whitelisted in `eslint.config.js`), then `npm run test` to execute the Jest suite and its page-level, section and script specs. Append `:coverage` (`npm run test:coverage`) to generate coverage reports with the same Jest configuration, which now scans the entire `tests/` folder.

Playwright powers the end-to-end checks under `tests/e2e`. Start them via `npm run test:e2e`, which launches the dev server on `127.0.0.1:3000` (the Playwright config uses that host and port). The Next.js config also lists `http://127.0.0.1:3000` in `allowedDevOrigins`, so Playwright can interact with the running app safely.

These commands run entirely locally; no extra setup is required beyond the standard `npm install` from the repository root.
