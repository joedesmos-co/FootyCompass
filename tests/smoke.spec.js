import { test, expect } from '@playwright/test';
import { waitForApp } from './helpers.js';

const ROUTES = [
  '/',
  '/explore',
  '/explore/players',
  '/explore/clubs',
  '/explore/leagues',
  '/players/lionel-messi',
  '/clubs/barcelona',
  '/leagues/premier-league',
  '/connections',
  '/play',
  '/play/career-guess',
  '/play/mystery-player',
  '/play/club-mastery',
  '/play/daily',
  '/tools/xi-builder',
  '/learn',
  '/learn/club-guides/arsenal',
  '/sources',
];

test.describe('route smoke tests', () => {
  for (const route of ROUTES) {
    test(`renders ${route}`, async ({ page }) => {
      const errors = [];
      page.on('pageerror', (error) => errors.push(`PAGEERROR ${error.message}`));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      const response = await page.goto(route);
      await waitForApp(page);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1').first()).toBeVisible();
      expect(await page.title()).not.toHaveLength(0);
      expect(await page.locator('link[rel="canonical"]').count()).toBeGreaterThan(0);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow).toBe(false);
      expect(errors).toEqual([]);
    });
  }

  test('404 page returns a real not-found status', async ({ page }) => {
    const response = await page.goto('/this-page-does-not-exist');
    await waitForApp(page);
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toContainText('not in the dataset');
  });

  test('skip link moves keyboard focus to main', async ({ page }) => {
    await page.goto('/');
    await waitForApp(page);
    await page.locator('.skip-link').focus();
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#main')).toBeFocused();
  });

  test('image elements are limited to documented local assets', async ({ page }) => {
    await page.goto('/players/lionel-messi');
    await waitForApp(page);
    const images = await page.locator('img').evaluateAll((nodes) => nodes.map((node) => ({ src: node.getAttribute('src'), alt: node.getAttribute('alt') })));
    expect(images.length).toBeGreaterThan(0);
    expect(images.every((image) => image.src?.startsWith('/images/'))).toBe(true);
    expect(images.every((image) => image.alt)).toBe(true);
  });
});
