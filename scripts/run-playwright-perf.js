#!/usr/bin/env node
import { chromium } from '@playwright/test';
const url = process.env.TARGET_URL || 'http://localhost:3000';

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'load' });
  // Collect metrics
  const metrics = await page.evaluate(() => {
    const perf = window.performance;
    const navigation = perf.getEntriesByType('navigation')[0] || {};
    const lcpEntries = performance.getEntriesByType('largest-contentful-paint') || [];
    const lcp = lcpEntries.length ? lcpEntries[lcpEntries.length -1].renderTime || lcpEntries[lcpEntries.length -1].startTime : null;
    const fcpEntries = performance.getEntriesByName('first-contentful-paint') || [];
    const fcp = fcpEntries.length ? fcpEntries[0].startTime : null;
    return {
      url: location.href,
      timing: {
        domContentLoaded: navigation.domContentLoadedEventEnd,
        loadEvent: navigation.loadEventEnd,
        responseEnd: navigation.responseEnd,
      },
      metrics: {
        lcp,
        fcp,
      },
    };
  });
  console.log(JSON.stringify(metrics, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(2); });
