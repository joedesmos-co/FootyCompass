import { test, expect } from '@playwright/test';
import { waitForApp } from './helpers.js';

const XI = ['Manuel Neuer', 'Paolo Maldini', 'Sergio Ramos', 'Virgil van Dijk', 'Cafu', 'Xavi', 'Zinedine Zidane', 'Kevin De Bruyne', 'Lionel Messi', 'Ronaldo Nazário', 'Marta'];

async function pickPlayer(page, index, name) {
  await page.locator('[class*="pitchSlot"]').nth(index).click();
  const search = page.locator('[class*="pickerSearch"] input');
  await search.fill(name);
  const row = page.locator('[class*="pickerRow"]').filter({ hasText: name }).first();
  await expect(row).toBeVisible();
  await row.click();
}

test.describe('lineup tools', () => {
  test('formation changes preserve players', async ({ page }) => {
    await page.goto('/tools/xi-builder');
    await waitForApp(page);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await waitForApp(page);
    await pickPlayer(page, 0, 'Manuel Neuer');
    await pickPlayer(page, 1, 'Paolo Maldini');
    await expect(page.getByText('2/11 selected')).toBeVisible();
    await page.locator('select').first().selectOption('3-5-2');
    await expect(page.getByText('2/11 selected')).toBeVisible();
    await expect(page.locator('[class*="pitchSlot"]').filter({ hasText: 'Manuel Neuer' })).toBeVisible();
  });

  test('fills, saves, removes and exports an XI', async ({ page }) => {
    await page.goto('/tools/xi-builder');
    await waitForApp(page);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await waitForApp(page);
    for (let i = 0; i < XI.length; i += 1) await pickPlayer(page, i, XI[i]);
    await expect(page.getByText('11/11 selected')).toBeVisible();
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByText('Saved locally in this browser.')).toBeVisible();
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('footycompass.xi.v1') || 'null'));
    expect(saved?.slots?.gk).toBe('manuel-neuer');
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Export PNG' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.png$/);
    await download.saveAs('qa/screenshots/exported-xi.png');
  });

  test('dream team all-time preset loads eleven players', async ({ page }) => {
    await page.goto('/tools/dream-team');
    await waitForApp(page);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await waitForApp(page);
    await page.getByRole('button', { name: /Load all-time XI/ }).click();
    await expect(page.getByText('11/11 selected')).toBeVisible();
    await expect(page.getByText('FootyCompass all-time XI').first()).toBeVisible();
  });

  test('dream team club, nationality and blank presets are usable', async ({ page }) => {
    await page.goto('/tools/dream-team');
    await waitForApp(page);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await waitForApp(page);
    await page.getByRole('button', { name: /Load club legends/ }).click();
    await expect(page.getByText('11/11 selected')).toBeVisible();
    await page.getByRole('button', { name: /Load nationality XI/ }).click();
    expect(await page.locator('[class*="pitchSlotFilled"]').count()).toBeGreaterThan(5);
    await page.getByRole('button', { name: /Start blank/ }).click();
    await expect(page.getByText('0/11 selected')).toBeVisible();
  });

  test('mobile touch selects a slot and a player', async ({ page, hasTouch }) => {
    test.skip(!hasTouch, 'Touch-only interaction check');
    await page.goto('/tools/xi-builder');
    await waitForApp(page);
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await waitForApp(page);
    await page.locator('[class*="pitchSlot"]').first().tap();
    await expect(page.getByText('Select player').first()).toBeVisible();
    const search = page.locator('[class*="pickerSearch"] input');
    await search.fill('Manuel Neuer');
    await page.locator('[class*="pickerRow"]').filter({ hasText: 'Manuel Neuer' }).first().tap();
    await expect(page.getByText('1/11 selected')).toBeVisible();
  });
});

test('lineup picker swaps a player already in the XI', async ({ page }) => {
  await page.goto('/tools/xi-builder');
  await waitForApp(page);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await waitForApp(page);
  await pickPlayer(page, 0, 'Manuel Neuer');
  await expect(page.getByText('1/11 selected')).toBeVisible();
  await page.locator('[class*="pitchSlot"]').nth(1).click();
  const search = page.locator('[class*="pickerSearch"] input');
  await search.fill('Manuel Neuer');
  await page.locator('[class*="pickerRow"]').filter({ hasText: 'Manuel Neuer' }).first().click();
  await expect(page.getByText(/Manuel Neuer moved to the vacated slot/)).toBeVisible();
  await expect(page.getByText('1/11 selected')).toBeVisible();
});

test('lineup picker supports nationality filtering', async ({ page }) => {
  await page.goto('/tools/xi-builder');
  await waitForApp(page);
  await page.locator('[class*="pitchSlot"]').first().click();
  const nationality = page.getByLabel('Filter by nationality');
  await expect(nationality).toBeVisible();
  await nationality.selectOption('Argentina');
  await expect(page.locator('[class*="pickerRow"]').first()).toContainText('Argentina');
});
