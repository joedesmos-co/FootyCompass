import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { waitForApp } from './helpers.js';

const CULTURE_PAGES = [
  ['front page', '/design-lab/culture'],
  ['player file', '/design-lab/culture/player'],
  ['club file', '/design-lab/culture/club'],
  ['daily game', '/design-lab/culture/game'],
  ['XI builder', '/design-lab/culture/xi'],
];

test.describe('Football Culture reference', () => {
  for (const [name, path] of CULTURE_PAGES) {
    test(`${name} loads without console errors or overflow`, async ({ page }) => {
      const errors = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
      await page.goto(path);
      await waitForApp(page);
      await expect(page.locator('h1').first()).toBeVisible();
      const robots = await page.locator('meta[name="robots"]').getAttribute('content');
      expect(robots).toContain('noindex');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(overflow).toBe(false);
      expect(errors).toEqual([]);
    });
  }

  test('player tabs and season/competition filters work', async ({ page }) => {
    await page.goto('/design-lab/culture/player');
    await waitForApp(page);
    await page.getByRole('tab', { name: 'Statistics' }).click();
    await expect(page.getByRole('tab', { name: 'Statistics' })).toHaveAttribute('aria-selected', 'true');
    await page.getByLabel('Season').selectOption('2018-19');
    await expect(page.getByLabel('Season')).toHaveValue('2018-19');
    await page.getByRole('button', { name: 'League', exact: true }).click();
    await expect(page.getByRole('button', { name: 'League', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText('34', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('36', { exact: true }).first()).toBeVisible();
    for (const tab of ['Career', 'Honours', 'About', 'Overview']) {
      await page.getByRole('tab', { name: tab }).click();
      await expect(page.getByRole('tab', { name: tab })).toHaveAttribute('aria-selected', 'true');
      await expect(page.locator('[role="tabpanel"] h2').first()).toBeVisible();
    }
  });

  test('club tabs switch and club files retain their own identity', async ({ page }) => {
    await page.goto('/design-lab/culture/club');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText(/barcelona/i);
    for (const tab of ['Squad', 'Statistics', 'History', 'Honours', 'Fan Guide']) {
      await page.getByRole('tab', { name: tab }).click();
      await expect(page.getByRole('tab', { name: tab })).toHaveAttribute('aria-selected', 'true');
      await expect(page.locator('[role="tabpanel"] h2').first()).toBeVisible();
    }
    await page.locator('[class*="clubSwitcher"] a').filter({ hasText: 'Liverpool' }).click();
    await expect(page.locator('h1')).toContainText(/liverpool/i);
    await expect(page.locator('h2').filter({ hasText: 'The Kop is a method.' }).first()).toBeVisible();
    await page.locator('[class*="clubSwitcher"] a').filter({ hasText: 'Boca Juniors' }).click();
    await expect(page.locator('h1')).toContainText(/boca juniors/i);
    await expect(page.locator('h2').filter({ hasText: 'Half plus one.' }).first()).toBeVisible();
  });

  test('daily game completes, shows a result and can replay', async ({ page }) => {
    await page.goto('/design-lab/culture/game');
    await waitForApp(page);
    for (let question = 0; question < 5; question += 1) {
      await page.locator('button[class*="option"]').first().click();
      await expect(page.getByRole('status')).toBeVisible();
      await page.getByRole('button', { name: /Next question|See full time/ }).click();
    }
    await expect(page.getByText('Personal best')).toBeVisible();
    await expect(page.getByText('Every answer, sourced.')).toBeVisible();
    await page.getByRole('button', { name: 'Play the demo again' }).click();
    await expect(page.getByText('Question 1 of 5')).toBeVisible();
  });

  test('XI builder places a player, changes formation and saves', async ({ page }) => {
    await page.goto('/design-lab/culture/xi');
    await waitForApp(page);
    await page.locator('[class*="boardSlotEmpty"]').first().click();
    await page.locator('[class*="xiSearch"] input').fill('Neuer');
    await page.locator('button[class*="xiPlayerRow"]').filter({ hasText: 'Manuel Neuer' }).first().click();
    await expect(page.locator('[class*="xiStatus"] span').first()).toHaveText('1/11 selected');
    await page.getByLabel('Formation').selectOption('4-2-3-1');
    await expect(page.locator('[class*="xiPitchHead"] h2')).toHaveText('4-2-3-1');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(page.locator('[class*="xiStatus"]')).toContainText('Saved locally');
  });

  test('XI builder exports a PNG when eleven players are selected', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-desktop', 'Canvas download is covered on Chromium desktop');
    await page.goto('/design-lab/culture/xi');
    await waitForApp(page);
    const used = new Set();
    for (let index = 0; index < 11; index += 1) {
      const empty = page.locator('[class*="boardSlotEmpty"]').first();
      await empty.click();
      const rows = page.locator('button[class*="xiPlayerRow"]');
      const names = await rows.locator('strong').allTextContents();
      const pick = names.findIndex((name) => !used.has(name));
      expect(pick).toBeGreaterThanOrEqual(0);
      used.add(names[pick]);
      await rows.nth(pick).click();
    }
    await expect(page.locator('[class*="xiStatus"] span').first()).toHaveText('11/11 selected');
    const [download] = await Promise.all([
      page.waitForEvent('download', { timeout: 20000 }),
      page.getByRole('button', { name: 'Export PNG' }).click(),
    ]);
    expect(download.suggestedFilename()).toBe('my-football-culture-xi.png');
    await expect(page.locator('[class*="xiStatus"]')).toContainText('PNG exported');
  });

  test('homepage search opens the real universal search', async ({ page }) => {
    await page.goto('/design-lab/culture');
    await waitForApp(page);
    const search = page.locator('input[id^="culture-search"]:visible').first();
    await search.fill('Messi');
    await search.locator('xpath=..').getByRole('button', { name: 'Search' }).click();
    await page.waitForURL(/\/search\?q=Messi/);
    await expect(page.locator('h1')).toContainText('Find a thread');
  });

  test('mobile menu exposes the same direct navigation', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/design-lab/culture');
    await waitForApp(page);
    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(page.getByRole('navigation', { name: 'Mobile football sections' })).toBeVisible();
    await page.getByRole('navigation', { name: 'Mobile football sections' }).getByRole('link', { name: 'Clubs' }).click();
    await page.waitForURL(/\/explore\/clubs/);
  });

  test('culture surfaces pass automated WCAG A/AA checks', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-desktop', 'Axe scan runs once per build');
    const paths = [
      '/design-lab',
      '/design-lab/culture',
      '/design-lab/culture/player',
      '/design-lab/culture/club',
      '/design-lab/culture/game',
      '/design-lab/culture/xi',
    ];
    for (const path of paths) {
      await page.goto(path);
      await waitForApp(page);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      expect(results.violations, `${path}: ${results.violations.map((v) => v.id).join(', ')}`).toEqual([]);
    }
  });
});
