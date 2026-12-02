import { test, expect } from '@playwright/test';
import { waitForApp } from './helpers.js';

test.describe('search and navigation', () => {
  test('home search navigates to a player profile', async ({ page }) => {
    await page.goto('/');
    await waitForApp(page);
    const search = page.locator('input[type="search"]').first();
    await search.fill('messi');
    await page.locator('form').first().getByRole('button', { name: 'Search' }).click();
    await page.waitForURL(/\/search\?q=messi/);
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Find a thread');
    await expect(page.locator('[class*="rowTitle"]').first()).toContainText('Lionel Messi');
    await page.locator('[class*="rowTitle"]').first().click();
    await page.waitForURL(/\/players\/lionel-messi/);
    await expect(page.locator('h1')).toContainText('Lionel Messi');
  });

  test('keyboard search dialog, accents and typo tolerance', async ({ page }) => {
    await page.goto('/');
    await waitForApp(page);
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Search FootyCompass' });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('textbox').fill('odegard');
    await expect(dialog.getByText('Martin Ødegaard').first()).toBeVisible();
    await dialog.getByRole('textbox').fill('mbape');
    await expect(dialog.getByText('Kylian Mbappé').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('search page shows grouped results and empty state', async ({ page }) => {
    await page.goto('/search?q=barcelona');
    await waitForApp(page);
    await expect(page.getByText('Barcelona').first()).toBeVisible();
    await page.locator('input[aria-label="Search FootyCompass"]').fill('zzzzzz');
    await expect(page.getByText('No results in this section.').first()).toBeVisible();
  });

  test('legacy SPA route redirects to the new player path', async ({ page }) => {
    await page.goto('/player/haaland');
    await waitForApp(page);
    await page.waitForURL(/\/players\/erling-haaland/);
    await expect(page.locator('h1')).toContainText('Erling Haaland');
  });

  test('mobile menu opens and navigates', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Mobile-only navigation check');
    await page.goto('/');
    await waitForApp(page);
    await page.getByRole('button', { name: 'Open menu' }).click();
    const mobileNav = page.getByRole('navigation', { name: 'Mobile primary' });
    await expect(mobileNav).toBeVisible();
    await mobileNav.getByRole('link', { name: 'Players' }).click();
    await page.waitForURL(/\/explore\/players/);
    await expect(page.locator('h1')).toContainText('Every career leaves a trail');
  });
});
