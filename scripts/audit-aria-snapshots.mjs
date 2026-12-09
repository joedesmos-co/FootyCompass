/**
 * Capture ARIA snapshots for representative public pages. This complements the
 * axe suite; it is not a substitute for manual screen-reader testing.
 *
 * Run with the preview server active:
 *   npm run preview
 *   node scripts/audit-aria-snapshots.mjs
 */
import fs from 'node:fs';
import { chromium } from 'playwright';

const BASE = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:4173';
const PAGES = [
  ['home', '/'],
  ['player', '/players/carlos-tevez'],
  ['club', '/clubs/arsenal'],
  ['guide', '/learn/club-guides/arsenal'],
  ['game', '/play/club-mastery'],
  ['xi', '/tools/xi-builder'],
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const report = { generatedAt: new Date().toISOString(), note: 'Automated ARIA snapshots. Manual VoiceOver/NVDA testing remains outstanding.', pages: [] };
for (const [name, path] of PAGES) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__FOOTYCOMPASS_READY__ === true, { timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(300);
  const snapshot = await page.locator('main').ariaSnapshot();
  const h1 = await page.locator('h1').allInnerTexts();
  const buttons = await page.getByRole('button').count();
  const links = await page.getByRole('link').count();
  report.pages.push({ name, path, h1, buttons, links, snapshotLength: snapshot.length, snapshot: snapshot.slice(0, 12000) });
}
await browser.close();
fs.writeFileSync('qa/aria-snapshots.json', JSON.stringify(report, null, 2));
console.log({ pages: report.pages.length, snapshots: report.pages.map((item) => `${item.name}:${item.snapshotLength}`) });
