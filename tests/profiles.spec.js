import { test, expect } from '@playwright/test';
import { waitForApp } from './helpers.js';

test.describe('profile and connection pages', () => {
  test('player profile tabs show the sourced record', async ({ page }) => {
    await page.goto('/players/lionel-messi');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Lionel Messi');
    await expect(page.locator('[role="tab"]')).toHaveCount(5);
    await expect(page.getByText('Season stats')).toBeVisible();
    await page.getByRole('tab', { name: 'Statistics' }).click();
    await expect(page.getByText('Season by season')).toBeVisible();
    await expect(page.getByText('0.79')).toBeVisible();
    await page.getByRole('tab', { name: 'Career' }).click();
    await expect(page.getByText('The documented path')).toBeVisible();
    await expect(page.getByText('Paris Saint-Germain').first()).toBeVisible();
    await page.getByRole('tab', { name: 'Honours' }).click();
    await expect(page.getByText('Recorded achievements')).toBeVisible();
    await page.getByRole('tab', { name: 'About' }).click();
    await expect(page.getByText('The player, in context')).toBeVisible();
    await expect(page.locator('a[href="https://www.wikidata.org/wiki/Q615"]')).toBeVisible();
  });

  test('club profile links to its guide and honours', async ({ page }) => {
    await page.goto('/clubs/barcelona');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Barcelona');
    await expect(page.getByText('La Liga').first()).toBeVisible();
    await expect(page.getByText('UEFA Champions League').first()).toBeVisible();
    await page.getByRole('tab', { name: 'Fan Guide' }).click();
    await expect(page.getByText('The matchday guide')).toBeVisible();
    await expect(page.locator('a[href*="/learn/club-guides/barcelona"]').first()).toBeVisible();
  });

  test('league page shows clubs and title history', async ({ page }) => {
    await page.goto('/leagues/premier-league');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Premier League');
    await expect(page.getByText('Recorded title history').first()).toBeVisible();
    await expect(page.getByText('Manchester United').first()).toBeVisible();
  });

  test('connection explorer selects a player and finds a direct link', async ({ page }) => {
    await page.goto('/connections?player=marta');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Football is a web');
    await expect(page.locator('[class*="connectionCenter"] h3')).toContainText('Marta');
    const selects = page.locator('select');
    await selects.nth(1).selectOption('lionel-messi');
    await selects.nth(2).selectOption('xavi');
    await page.getByRole('button', { name: 'Find the link' }).click();
    await expect(page.getByText('Direct connection').first()).toBeVisible();
    await expect(page.getByText(/Their careers overlap/).first()).toBeVisible();
  });

  test('source page includes provenance and limitations', async ({ page }) => {
    await page.goto('/sources');
    await waitForApp(page);
    await expect(page.getByText('CC0 1.0').first()).toBeVisible();
    await expect(page.getByText('Known limitations').first()).toBeVisible();
    await expect(page.getByText('Overlaps are flagged, not guessed.').first()).toBeVisible();
    await expect(page.getByText('Conflicts are excluded and listed.').first()).toBeVisible();
  });
});
