import { test, expect } from '@playwright/test';
import { waitForApp } from './helpers.js';

test.describe('my club', () => {
  test('choose, persist and remove a favourite club', async ({ page }) => {
    await page.goto('/');
    await waitForApp(page);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await waitForApp(page);
    const search = page.getByPlaceholder('Search your club');
    await search.fill('Arsenal');
    const choice = page.getByRole('button', { name: /Arsenal/ }).first();
    await expect(choice).toBeVisible();
    await choice.click();
    await expect(page.getByRole('heading', { name: 'Arsenal' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Open My Club/ })).toBeVisible();
    const saved = await page.evaluate(() => localStorage.getItem('footycompass.my-club.v1'));
    expect(saved).toContain('arsenal');
    await page.reload();
    await waitForApp(page);
    await expect(page.getByRole('heading', { name: 'Arsenal' }).first()).toBeVisible();
    await page.goto('/my-club');
    await waitForApp(page);
    await expect(page.getByRole('heading', { name: 'Arsenal' }).first()).toBeVisible();
    await expect(page.getByText(/verified squad players/i).first()).toBeVisible();
    await expect(page.getByText(/Club Mastery/i).first()).toBeVisible();
    await expect(page.getByText('Traditions and rivalries').first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Build a current XI/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Build a legends XI/i })).toBeVisible();
    await page.goto('/');
    await waitForApp(page);
    await page.getByRole('button', { name: 'Change' }).click();
    await expect(page.getByPlaceholder('Search your club')).toBeVisible();
  });

  test('club profile can set the favourite club', async ({ page }) => {
    await page.goto('/clubs/liverpool');
    await waitForApp(page);
    await page.evaluate(() => localStorage.removeItem('footycompass.my-club.v1'));
    await page.reload();
    await waitForApp(page);
    await page.getByRole('button', { name: 'Set as my club' }).click();
    await expect(page.getByRole('button', { name: /Your club/ })).toBeVisible();
    await page.goto('/');
    await waitForApp(page);
    await expect(page.getByRole('heading', { name: 'Liverpool' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Open My Club/ })).toBeVisible();
  });
});
