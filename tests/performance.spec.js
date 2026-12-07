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


test('pre-hydration controls explain the wait instead of ignoring input', async ({ page }) => {
  await page.goto('/');
  await waitForApp(page);
  await page.evaluate(() => { window.__FOOTYCOMPASS_READY__ = false; });
  await page.getByRole('button', { name: /Search FootyCompass/i }).click();
  await expect(page.locator('#hydration-status')).toContainText(/Loading interactive controls/i);
  await page.evaluate(() => { window.__FOOTYCOMPASS_READY__ = true; });
});


test('throttled first-paint interaction gives immediate feedback', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'CDP throttling is Chromium-only');
  const client = await context.newCDPSession(page);
  await client.send('Network.enable');
  await client.send('Network.setCacheDisabled', { cacheDisabled: true });
  await client.send('Network.emulateNetworkConditions', {
    offline: false,
    latency: 150,
    downloadThroughput: (1.6 * 1024 * 1024) / 8,
    uploadThroughput: (750 * 1024) / 8,
  });
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: /Search FootyCompass/i }).click();
  await expect(page.getByRole('dialog').or(page.locator('#hydration-status'))).toBeVisible({ timeout: 5000 });
});

test('a club profile loads one club shard and not the full football graph', async ({ page }) => {
  const clubShards = [];
  const fullGraphRequests = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.pathname.startsWith('/data/profiles/clubs/')) clubShards.push(url.pathname);
    if (url.pathname === '/data/football.json' || url.pathname.includes('football-data')) fullGraphRequests.push(url.pathname);
  });
  await page.goto('/clubs/barcelona');
  await waitForApp(page);
  await expect(page.getByRole('heading', { level: 1, name: /Barcelona/i })).toBeVisible();
  expect(new Set(clubShards).size).toBeLessThanOrEqual(1);
  expect(fullGraphRequests).toHaveLength(0);
});

test('the home page does not download the full football graph', async ({ page }) => {
  const fullGraphRequests = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.pathname === '/data/football.json' || url.pathname.includes('football-data')) fullGraphRequests.push(url.pathname);
  });
  await page.goto('/');
  await waitForApp(page);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(fullGraphRequests).toHaveLength(0);
});
