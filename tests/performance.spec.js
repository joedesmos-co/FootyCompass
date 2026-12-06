import { test, expect } from '@playwright/test';
import { waitForApp } from './helpers.js';

test('initial HTML does not block on page/data modulepreloads', async ({ request }) => {
  const response = await request.get('/');
  expect(response.ok()).toBeTruthy();
  const html = await response.text();
  expect(html).not.toContain('rel="modulepreload"');
});

test('a player profile loads only its own statistics shard', async ({ page }) => {
  const shards = [];
  page.on('request', (request) => {
    if (request.url().includes('/data/playerStatsShards/')) shards.push(new URL(request.url()).pathname);
  });
  await page.goto('/players/lionel-messi');
  await waitForApp(page);
  expect(new Set(shards).size).toBeLessThanOrEqual(1);
});

test('homepage hydration preserves layout stability', async ({ page }) => {
  await page.addInitScript(() => {
    window.__footyCls = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__footyCls += entry.value;
    }).observe({ type: 'layout-shift', buffered: true });
  });
  await page.goto('/');
  await waitForApp(page);
  await page.waitForTimeout(1000);
  const cls = await page.evaluate(() => window.__footyCls);
  expect(cls).toBeLessThan(0.05);
});
