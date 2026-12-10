/**
 * Automated keyboard pass for representative public pages. This complements
 * axe and ARIA snapshots; it is not manual screen-reader testing.
 *
 * Run with the preview server active:
 *   npm run preview
 *   node scripts/audit-keyboard.mjs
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
const report = { generatedAt: new Date().toISOString(), note: 'Automated keyboard pass. Manual VoiceOver/NVDA testing remains outstanding.', pages: [] };
for (const [name, path] of PAGES) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__FOOTYCOMPASS_READY__ === true, { timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(300);
  const steps = [];
  for (let index = 0; index < 10; index += 1) {
    await page.keyboard.press('Tab');
    const active = await page.evaluate(() => {
      const element = document.activeElement;
      if (!element || element === document.body) return { tag: 'BODY', text: '', visible: false };
      const style = window.getComputedStyle(element);
      return {
        tag: element.tagName,
        text: (element.getAttribute('aria-label') || element.innerText || element.textContent || '').trim().slice(0, 90),
        visible: style.display !== 'none' && style.visibility !== 'hidden' && element.getBoundingClientRect().width > 0,
      };
    });
    steps.push(active);
  }
  report.pages.push({ name, path, steps, focusMoved: steps.some((step) => step.tag !== 'BODY' && step.visible) });
}
await browser.close();
fs.writeFileSync('qa/keyboard-audit.json', JSON.stringify(report, null, 2));
console.log({ pages: report.pages.length, focusMoved: report.pages.map((item) => item.focusMoved) });
