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
  await page.goto('/design-lab/flair/player/zico');
  await waitForApp(page);
  await page.getByRole('tab', { name: /statistics/i }).click();
  await expect(page.getByRole('heading', { name: /Read the scope/i })).toBeVisible();
  await expect(page.getByText(/700/).first()).toBeVisible();
  await page.getByRole('tab', { name: /about/i }).click();
  await expect(page.getByText(/Source biography/i).first()).toBeVisible();
});

test('Public home and navigation expose the Flair beta', async ({ page }) => {
  await page.goto('/');
  await waitForApp(page);
  await expect(page.getByRole('heading', { name: /Football, played loud/i })).toBeVisible();
  const toggle = page.getByRole('button', { name: /Open menu/i });
  if (await toggle.isVisible()) {
    await toggle.click();
    await expect(page.locator('#mobile-menu').getByRole('link', { name: /Flair/ })).toBeVisible();
    await page.getByRole('button', { name: /Close menu/i }).click();
  } else {
    await expect(page.getByRole('link', { name: 'Flair', exact: true })).toBeVisible();
  }
  await page.getByRole('link', { name: /Enter Flair/i }).click();
  await waitForApp(page);
  await expect(page).toHaveURL(/design-lab\/flair/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Football/i);
});

test('Flair native Mystery, Daily and Club Mastery are playable', async ({ page }) => {
  await page.goto('/design-lab/flair/mystery');
  await waitForApp(page);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Who is this career/i);
  await page.locator('[class*="clueLocked"] button').first().click();
  await page.locator('#flair-mystery-answer').fill('zzzz');
  await page.getByRole('button', { name: 'Guess', exact: true }).click();
  await expect(page.getByText(/Not quite|That surname is shared|Out of attempts/i)).toBeVisible();

  await page.goto('/design-lab/flair/daily');
  await waitForApp(page);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Five/i);
  await page.locator('[class*="optionFlair"]').first().click();
  await expect(page.getByText(/Correct\.|Not quite\./)).toBeVisible();

  await page.goto('/design-lab/flair/club-mastery');
  await waitForApp(page);
  await page.locator('[class*="clubPickCard"]').first().click();
  await page.locator('button[class*="masteryLevel"]').first().click();
  await expect(page.locator('[class*="questionCardFlair"]')).toBeVisible();
  await page.locator('[class*="optionFlair"]').first().click();
  await expect(page.getByText(/Correct\.|Not quite\./)).toBeVisible();
});

test('Flair XI share link restores the exact board', async ({ page }) => {
  await page.goto('/design-lab/flair/xi');
  await waitForApp(page);
  await page.locator('[class*="pitchSlot"]').first().click();
  await page.locator('[class*="pickerList"] button').first().click();
  await expect(page).toHaveURL(/xi=/);
  const shared = page.url();
  await page.goto(shared);
  await waitForApp(page);
  await expect(page.locator('[class*="pitchFilled"]')).toHaveCount(1);
});

test('Flair mobile menu opens and closes', async ({ page }) => {
  await page.goto('/design-lab/flair');
  await waitForApp(page);
  const toggle = page.getByRole('button', { name: /Open Flair menu/i });
  if (await toggle.isVisible()) {
    await toggle.click();
    await expect(page.locator('#flair-navigation')).toBeVisible();
    await expect(page.getByRole('link', { name: /Players/i }).first()).toBeVisible();
    await page.getByRole('button', { name: /Close Flair menu/i }).click();
    await expect(page.locator('#flair-navigation')).not.toBeVisible();
  }
});

test('Flair player statistics expose scope controls and international record', async ({ page }) => {
  await page.goto('/design-lab/flair/player/lionel-messi');
  await waitForApp(page);
  await page.getByRole('tab', { name: /statistics/i }).click();
  await expect(page.getByRole('button', { name: /League only/i })).toBeVisible();
  await page.getByRole('button', { name: /League only/i }).click();
  await expect(page.getByText(/International record/i)).toBeVisible();
  await expect(page.getByText(/208 caps/i)).toBeVisible();
});

test('Production mobile menu keeps its primary labels readable', async ({ page }) => {
  await page.goto('/');
  await waitForApp(page);
  const toggle = page.getByRole('button', { name: /Open menu/i });
  if (!(await toggle.isVisible())) return;
  await toggle.click();
  const players = page.locator('#mobile-menu').getByRole('link', { name: /Players/ });
  await expect(players).toBeVisible();
  const color = await players.evaluate((element) => getComputedStyle(element).color);
  expect(color).not.toBe('rgb(18, 19, 15)');
});

test('Public homepage daily discovery has no placeholder text and opens a real season', async ({ page }) => {
  await page.goto('/');
  await waitForApp(page);
  await expect(page.getByText(/dailyPlayer\.portrait/)).toHaveCount(0);
  const season = page.locator('[class*="dailySeason"]').first();
  await expect(season).toBeVisible();
  await expect(season.getByText(/Season to revisit/i)).toBeVisible();
  await expect(season.getByText(/Open the club history/i)).toBeVisible();
  await expect(season).toHaveAttribute('href', /\/clubs\/.*tab=history/);
});

test('Flair homepage shows six daily discovery cards', async ({ page }) => {
  await page.goto('/design-lab/flair');
  await waitForApp(page);
  await expect(page.getByRole('heading', { name: /Six ways into the record/i })).toBeVisible();
  await expect(page.locator('[class*="dailyCardKicker"]')).toHaveCount(6);
});

test('Career-total-only player profiles show totals without inventing seasons', async ({ page }) => {
  await page.goto('/players/alex-morgan');
  await waitForApp(page);
  await page.getByRole('tab', { name: /statistics/i }).click();
  await expect(page.getByText(/Career totals only/i)).toBeVisible();
  await expect(page.getByText('215', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('224', { exact: true }).first()).toBeVisible();
});

test('Daily result can download a share image', async ({ page }) => {
  await page.goto('/design-lab/flair/daily');
  await waitForApp(page);
  for (let index = 0; index < 5; index += 1) {
    const option = page.locator('[class*="optionFlair"]').first();
    if (await option.count()) await option.click();
    const next = page.getByRole('button', { name: /Next question|See the result/i });
    if (await next.count()) await next.first().click();
  }
  const downloadPromise = page.waitForEvent('download', { timeout: 20000 });
  await page.getByRole('button', { name: /Download image/i }).first().click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/^footycompass-daily-.*\.png$/);
});

test('Club player filters do not expose undefined eras', async ({ page }) => {
  await page.goto('/clubs/barcelona');
  await waitForApp(page);
  await page.getByRole('tab', { name: /players/i }).click();
  await expect(page.getByText(/undefined0s/)).toHaveCount(0);
});
