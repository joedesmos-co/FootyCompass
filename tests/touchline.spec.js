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

  test('basic squad identities are navigable but noindex', async ({ page }) => {
    await page.goto('/players/squad-arsenal-marcell-washington');
    await waitForApp(page);
    await expect(page.locator('h1')).toContainText('Marcell Washington');
    await expect(page.getByText(/Academy \/ squad identity|Squad identity/i).first()).toBeVisible();
    const robots = await page.locator('meta[name="robots"]').getAttribute('content');
    expect(robots).toContain('noindex');
  });

  test('all recorded heights are plausible centimetre values', () => {
    const data = JSON.parse(fs.readFileSync('src/data/football.json', 'utf8'));
    const invalid = data.players.filter((player) => player.heightCm != null && (player.heightCm < 140 || player.heightCm > 230));
    expect(invalid).toEqual([]);
  });

  test('commercial-safe data withholds official squads and overlays', () => {
    const safeSquads = JSON.parse(fs.readFileSync('src/data/commercial/currentSquads.json', 'utf8'));
    const safeProfiles = JSON.parse(fs.readFileSync('src/data/commercial/squadProfiles.json', 'utf8'));
    const safeStats = JSON.parse(fs.readFileSync('src/data/commercial/verifiedPlayerStats.json', 'utf8'));
    expect(Object.keys(safeSquads.clubs)).toHaveLength(0);
    expect(Object.keys(safeProfiles.players)).toHaveLength(0);
    const refs = Object.values(safeStats.sources || {}).map((source) => source.name || '');
    expect(refs.some((name) => /Premier League|La Liga/i.test(name))).toBe(false);
  });

  test('homepage opens with the football cover story', async ({ page }) => {
    await page.goto('/');
    await waitForApp(page);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/Messi/i);
    await expect(page.getByRole('search')).toBeVisible();
    const coverLines = page.locator('[class*="coverLines"]');
    await expect(coverLines.getByText(/club profiles/i)).toBeVisible();
    await expect(coverLines.getByText(/leagues/i)).toBeVisible();
  });
});
