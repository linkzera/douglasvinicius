import { devices, defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: process.env.PLAYWRIGHT_TEST_DIR || './tests/e2e',
  timeout: 60_000,
  webServer: {
    command: 'npm run dev',
    port: 3000,
    reuseExistingServer: true,
    timeout: 120_000,
  },
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:3000',
    actionTimeout: 20_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    // Local: defina PLAYWRIGHT_CHANNEL=chrome (ou msedge) para reaproveitar o
    // navegador instalado na máquina, sem baixar o Chromium do Playwright.
    // Sem a variável (CI), usa o Chromium padrão do Playwright.
    ...(process.env.PLAYWRIGHT_CHANNEL ? { channel: process.env.PLAYWRIGHT_CHANNEL } : {}),
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
})
