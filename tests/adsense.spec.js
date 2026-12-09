import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from './base.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = path.join(ROOT, 'dist');
const routes = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/routes.json'), 'utf8')).routes;
const PUBLISHER = 'ca-pub-8017727208750483';
const SCRIPT = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUBLISHER}`;

function fileFor(routePath) {
  if (routePath === '/') return path.join(DIST, 'index.html');
  return path.join(DIST, routePath.replace(/^\//, ''), 'index.html');
}

test('ads.txt contains the exact authorised publisher entry', () => {
  const adsTxt = fs.readFileSync(path.join(DIST, 'ads.txt'), 'utf8');
  expect(adsTxt.trim()).toBe('google.com, pub-8017727208750483, DIRECT, f08c47fec0942fa0');
});

test('eligible public pages carry exactly one AdSense script in the head', () => {
  const eligible = routes.filter((route) => route.adEligible === true);
  expect(eligible.length).toBeGreaterThan(1000);
  for (const route of eligible) {
    const html = fs.readFileSync(fileFor(route.path), 'utf8');
    const count = (html.match(/adsbygoogle\.js\?client=ca-pub-8017727208750483/g) || []).length;
    expect(count, `${route.path} should contain one AdSense script`).toBe(1);
    const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] || '';
    expect(head, `${route.path} script should be in the head`).toContain(SCRIPT);
    const withoutScript = html.replace(/<script[^>]+adsbygoogle\.js\?client=[^>]+><\/script>/g, '');
    expect(withoutScript).not.toContain('class="adsbygoogle');
    expect(withoutScript).not.toContain('aswift');
    expect(withoutScript).not.toContain('googlesyndication');
    expect(withoutScript).not.toContain('adtrafficquality');
    expect(html).not.toContain('googleads.g.doubleclick.net');
  }
});

test('representative public pages carry the correct publisher ID', () => {
  for (const routePath of ['/', '/players/carlos-tevez', '/clubs/arsenal', '/learn/club-guides/arsenal', '/leagues/premier-league']) {
    const html = fs.readFileSync(fileFor(routePath), 'utf8');
    expect(html).toContain(PUBLISHER);
    expect(html.match(/adsbygoogle\.js\?client=ca-pub-8017727208750483/g)?.length || 0).toBe(1);
  }
});

test('experimental, legal, game and thin pages are ad-excluded', () => {
  for (const routePath of ['/privacy', '/terms', '/play/club-mastery', '/tools/xi-builder', '/search', '/design-lab/flair/player/lionel-messi', '/players/safouane-benzahra']) {
    const html = fs.readFileSync(fileFor(routePath), 'utf8');
    expect(html).not.toContain('adsbygoogle');
    expect(html).not.toContain('aswift');
    expect(html).not.toContain('googlesyndication');
    expect(html).not.toContain('adtrafficquality');
    expect(html).not.toContain('googleads.g.doubleclick.net');
  }
});

test('built HTML contains no duplicate script and no ad-unit push calls', () => {
  const eligible = routes.filter((route) => route.adEligible === true);
  for (const route of eligible) {
    const html = fs.readFileSync(fileFor(route.path), 'utf8');
    const scriptCount = (html.match(/<script[^>]+adsbygoogle\.js\?client=/g) || []).length;
    expect(scriptCount, `${route.path} duplicate script`).toBe(1);
    expect(html).not.toContain('adsbygoogle.push');
    const withoutScript = html.replace(/<script[^>]+adsbygoogle\.js\?client=[^>]+><\/script>/g, '');
    expect(withoutScript).not.toContain('class="adsbygoogle');
    expect(withoutScript).not.toContain('aswift');
    expect(withoutScript).not.toContain('googlesyndication');
    expect(withoutScript).not.toContain('adtrafficquality');
  }
});

test('SPA navigation from an eligible page to an excluded game removes advertising code', async ({ page }) => {
  await page.goto('/');
  await page.waitForFunction(() => window.__FOOTYCOMPASS_READY__ === true);
  await page.waitForTimeout(400);
  expect(await page.locator('script[src*="adsbygoogle.js"]').count()).toBe(1);
  await page.locator('footer a[href="/privacy"]').first().click();
  await page.waitForTimeout(600);
  expect(await page.locator('script[src*="adsbygoogle.js"]').count()).toBe(0);
  expect(await page.locator('ins.adsbygoogle, iframe[id^="aswift"], iframe[src*="doubleclick"]').count()).toBe(0);
  expect(await page.evaluate(() => document.documentElement.dataset.adsenseEligible)).toBe('false');
});
