import fs from 'node:fs';
import { test, expect } from '@playwright/test';
import { waitForApp } from './helpers.js';

test.describe('Touchline coverage', () => {
  test('profile completeness audit records the expanded universe', async () => {
    const audit = JSON.parse(fs.readFileSync('qa/profile-completeness.json', 'utf8'));
    expect(audit.players.total).toBeGreaterThanOrEqual(900);
    expect(audit.squads.linkedPct).toBeGreaterThanOrEqual(30);
    expect(audit.clubs.substantive).toBeGreaterThanOrEqual(150);
  });

  test('a newly resolved squad player has a navigable profile', async ({ page }) => {
    await page.goto('/players/david-raya');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('David Raya');
    await expect(page.getByText('Arsenal').first()).toBeVisible();
    await page.getByRole('tab', { name: 'Statistics' }).click();
    await expect(page.getByText('Season by season')).toBeVisible();
  });

  test('new club guide is wired into the club profile', async ({ page }) => {
    await page.goto('/clubs/atletico-madrid');
    await waitForApp(page);
    await page.getByRole('tab', { name: 'Fan Guide' }).click();
    await expect(page.getByText('Identity and origins').first()).toBeVisible();
    await expect(page.getByText(/Madrid derby/i).first()).toBeVisible();
  });

  test('homepage opens with the football cover story', async ({ page }) => {
    await page.goto('/');
    await waitForApp(page);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Messi/i);
    await expect(page.getByRole('search')).toBeVisible();
    await expect(page.getByText(/official stat overlays/i).first()).toBeVisible();
  });
});
