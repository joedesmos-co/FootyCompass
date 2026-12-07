import { test, expect } from '@playwright/test';
import { waitForApp } from './helpers.js';

test('Flair home and player atlas open a real player file', async ({ page }) => {
  await page.goto('/design-lab/flair');
  await waitForApp(page);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Football/i);
  await page.getByRole('link', { name: /Enter the player atlas/i }).click();
  await waitForApp(page);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Pick a career/i);
  const first = page.locator('a[class*="playerCard"]').first();
  await expect(first).toBeVisible();
  await first.click();
  await waitForApp(page);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText(/Player file/i).first()).toBeVisible();
});

test('Flair club file exposes squad, history and honours tabs', async ({ page }) => {
  await page.goto('/design-lab/flair/clubs?id=barcelona');
  await waitForApp(page);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Barcelona');
  await page.getByRole('tab', { name: /players/i }).click();
  await expect(page.getByRole('heading', { name: /Current squad/i })).toBeVisible();
  await page.getByRole('tab', { name: /history/i }).click();
  await expect(page.getByRole('heading', { name: /Seasons in the file/i })).toBeVisible();
  await page.getByRole('tab', { name: /honours/i }).click();
  await expect(page.getByRole('heading', { name: /Recorded honours/i })).toBeVisible();
});

test('Flair Career Challenge starts, accepts a guess and shows feedback', async ({ page }) => {
  await page.goto('/design-lab/flair/career');
  await waitForApp(page);
  await page.getByRole('button', { name: /Scout/i }).click();
  await expect(page.locator('#flair-answer')).toBeVisible();
  await page.locator('#flair-answer').fill('zzzz');
  await page.locator('#flair-answer').press('Enter');
  await expect(page.getByText(/Not quite|Out of attempts/i)).toBeVisible();
});

test('Flair XI and My Club are interactive', async ({ page }) => {
  await page.goto('/design-lab/flair/xi');
  await waitForApp(page);
  await page.locator('button').filter({ hasText: /Pick/ }).first().click();
  const option = page.locator('[class*="pickerList"] button').first();
  await option.click();
  await expect(page.locator('[class*="pitchSlot"] strong').first()).not.toHaveText('Pick');
  await page.goto('/design-lab/flair/my-club');
  await waitForApp(page);
  await page.locator('[class*="pickCard"]').first().click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('Flair discovery routes are working', async ({ page }) => {
  for (const path of ['/design-lab/flair/leagues', '/design-lab/flair/leagues?id=premier-league', '/design-lab/flair/time-machine', '/design-lab/flair/head-to-head', '/design-lab/flair/journey', '/design-lab/flair/passport']) {
    await page.goto(path);
    await waitForApp(page);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});

test('Flair player file exposes statistics and source biography tabs', async ({ page }) => {
  await page.goto('/design-lab/flair/players?id=zico');
  await waitForApp(page);
  await page.getByRole('tab', { name: /statistics/i }).click();
  await expect(page.getByText(/Read the scope/i)).toBeVisible();
  await expect(page.getByText(/700/).first()).toBeVisible();
  await page.getByRole('tab', { name: /about/i }).click();
  await expect(page.getByText(/Source biography/i).first()).toBeVisible();
});
