import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { waitForApp } from './helpers.js';

const DIRECTIONS = [
  { id: 'matchday', label: 'Matchday' },
  { id: 'heritage', label: 'Heritage' },
  { id: 'night', label: 'Night Match' },
];

test.describe('design lab reference pages', () => {
  for (const direction of DIRECTIONS) {
    test(`${direction.label} player tabs are functional`, async ({ page }) => {
      await page.goto(`/design-lab/${direction.id}/player`);
      await waitForApp(page);
      await expect(page.locator('h1')).toBeVisible();
      for (const tab of ['Statistics', 'Career', 'Honours', 'About']) {
        await page.getByRole('tab', { name: tab }).click();
        await expect(page.getByRole('tab', { name: tab })).toHaveAttribute('aria-selected', 'true');
        await expect(page.locator('h2').first()).toBeVisible();
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow).toBe(false);
    });

    test(`${direction.label} club tabs are functional`, async ({ page }) => {
      await page.goto(`/design-lab/${direction.id}/club`);
      await waitForApp(page);
      for (const tab of ['Squad', 'Statistics', 'History', 'Honours', 'Fan Guide']) {
        await page.getByRole('tab', { name: tab }).click();
        await expect(page.getByRole('tab', { name: tab })).toHaveAttribute('aria-selected', 'true');
        await expect(page.locator('h2, h3').first()).toBeVisible();
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow).toBe(false);
    });

    test(`${direction.label} homepage loads without console errors`, async ({ page }) => {
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
      await page.goto(`/design-lab/${direction.id}`);
      await waitForApp(page);
      await expect(page.locator('h1')).toBeVisible();
      const robots = await page.locator('meta[name="robots"]').getAttribute('content');
      expect(robots).toContain('noindex');
      expect(errors).toEqual([]);
    });
  }

  test('design lab home search navigates to the real search', async ({ page }) => {
    await page.goto('/design-lab/matchday');
    await waitForApp(page);
    const search = page.locator('input[aria-label="Search FootyCompass"]:visible').first();
    await search.fill('Messi');
    await search.locator('xpath=..').getByRole('button').first().click();
    await page.waitForURL(/\/search\?q=Messi/);
    await expect(page.locator('h1')).toContainText('Find a thread');
  });

  test('design lab surfaces pass automated WCAG A/AA checks', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-desktop', 'Axe scan runs once per build');
    for (const path of ['/design-lab/matchday', '/design-lab/matchday/player', '/design-lab/matchday/club', '/design-lab/heritage', '/design-lab/heritage/player', '/design-lab/heritage/club', '/design-lab/night', '/design-lab/night/player', '/design-lab/night/club', '/design-lab/broadcast', '/design-lab/collection', '/design-lab/culture-proof', '/design-lab/connections', '/design-lab/journey', '/design-lab/time-machine', '/design-lab/head-to-head', '/design-lab/passport']) {
      await page.goto(path);
      await waitForApp(page);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(results.violations, `${path}: ${results.violations.map((v) => v.id).join(', ')}`).toEqual([]);
    }
  });
});
