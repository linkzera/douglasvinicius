import { expect, test } from '@playwright/test';
import type { PerformanceEntry } from 'node:perf_hooks';

test('collect basic web vitals', async ({ page }) => {
  const url = process.env.TARGET_URL || 'http://localhost:3000';
  await page.goto(url, { waitUntil: 'load' });
  const metrics = await page.evaluate(() => {
    const perf = window.performance;
    const nav = perf.getEntriesByType('navigation')[0] || {};
    const lcpEntries = performance.getEntriesByType('largest-contentful-paint') || [];
    const lcpEntry = lcpEntries.length ? (lcpEntries[lcpEntries.length - 1] as PerformanceEntry & { renderTime: number }) : null;
    const lcp = lcpEntry ? lcpEntry.renderTime || lcpEntry.startTime : null;
    return { navigation: nav, lcp };
  });
  console.log('perf metrics', metrics);
  expect(metrics.lcp === null || metrics.lcp < 2500).toBeTruthy();
});
