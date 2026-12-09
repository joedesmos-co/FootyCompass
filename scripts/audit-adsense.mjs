/**
 * AdSense integration audit for the built dist and, optionally, the live site.
 *
 * Run: node scripts/audit-adsense.mjs
 * Live: node scripts/audit-adsense.mjs --live
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const LIVE = process.argv.includes('--live');
const PUBLISHER = 'ca-pub-8017727208750483';
const SCRIPT = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUBLISHER}`;
const EXPECTED_ADS_TXT = 'google.com, pub-8017727208750483, DIRECT, f08c47fec0942fa0';
const routes = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/routes.json'), 'utf8')).routes;

function fileFor(routePath) {
  if (routePath === '/') return path.join(DIST, 'index.html');
  if (routePath === '/404') return path.join(DIST, '404.html');
  return path.join(DIST, routePath.replace(/^\//, ''), 'index.html');
}

function scriptCount(html) {
  return (html.match(/adsbygoogle\.js\?client=ca-pub-8017727208750483/g) || []).length;
}

function headContainsScript(html) {
  return (html.match(/<head>([\s\S]*?)<\/head>/)?.[1] || '').includes(SCRIPT);
}

const report = {
  generatedAt: new Date().toISOString(),
  publisher: PUBLISHER,
  eligibleRoutes: routes.filter((route) => route.adEligible === true).length,
  checked: 0,
  errors: [],
  warnings: [],
  sample: {},
  adsTxt: null,
};

if (LIVE) {
  const base = 'https://footycompass.com';
  const adsResponse = await fetch(`${base}/ads.txt?audit=${Date.now()}`);
  const adsText = (await adsResponse.text()).trim();
  report.adsTxt = { status: adsResponse.status, contentType: adsResponse.headers.get('content-type'), exact: adsText === EXPECTED_ADS_TXT, text: adsText };
  if (adsResponse.status !== 200) report.errors.push({ route: '/ads.txt', error: `HTTP ${adsResponse.status}` });
  if (adsText !== EXPECTED_ADS_TXT) report.errors.push({ route: '/ads.txt', error: `Unexpected content: ${adsText}` });
  if (!/text\/plain/i.test(adsResponse.headers.get('content-type') || '')) report.warnings.push({ route: '/ads.txt', warning: `Content-Type ${adsResponse.headers.get('content-type')}` });
  for (const routePath of ['/', '/players/carlos-tevez', '/clubs/arsenal', '/learn/club-guides/arsenal', '/leagues/premier-league']) {
    const response = await fetch(`${base}${routePath}?audit=${Date.now()}`);
    const html = await response.text();
    const count = scriptCount(html);
    report.sample[routePath] = { status: response.status, count, inHead: headContainsScript(html) };
    if (response.status !== 200) report.errors.push({ route: routePath, error: `HTTP ${response.status}` });
    if (count !== 1) report.errors.push({ route: routePath, error: `AdSense script count ${count}` });
  }
  for (const routePath of ['/privacy', '/play/club-mastery', '/design-lab/flair/player/lionel-messi']) {
    const response = await fetch(`${base}${routePath}?audit=${Date.now()}`);
    const html = await response.text();
    const count = scriptCount(html);
    report.sample[routePath] = { status: response.status, count, excluded: count === 0 };
    if (count !== 0) report.errors.push({ route: routePath, error: `Excluded page contains ${count} AdSense scripts` });
  }
} else {
  const adsText = fs.readFileSync(path.join(DIST, 'ads.txt'), 'utf8').trim();
  report.adsTxt = { status: 200, exact: adsText === EXPECTED_ADS_TXT, text: adsText };
  if (adsText !== EXPECTED_ADS_TXT) report.errors.push({ route: '/ads.txt', error: `Unexpected content: ${adsText}` });
  for (const route of routes) {
    let html;
    try {
      html = fs.readFileSync(fileFor(route.path), 'utf8');
    } catch {
      report.errors.push({ route: route.path, error: 'Missing prerendered file' });
      continue;
    }
    report.checked += 1;
    const count = scriptCount(html);
    if (route.adEligible === true) {
      if (count !== 1) report.errors.push({ route: route.path, error: `Eligible page script count ${count}` });
      if (!headContainsScript(html)) report.errors.push({ route: route.path, error: 'Eligible page script is not in the head' });
    } else if (count !== 0) {
      report.errors.push({ route: route.path, error: `Excluded page script count ${count}` });
    }
    if (html.includes('adsbygoogle.push')) report.errors.push({ route: route.path, error: 'Ad-unit push call found' });
    const withoutScript = html.replace(/<script[^>]+adsbygoogle\.js\?client=[^>]+><\/script>/g, '');
    if (/class="[^"]*adsbygoogle|aswift|googlesyndication|doubleclick|adtrafficquality|recaptcha\/api2/i.test(withoutScript)) report.errors.push({ route: route.path, error: 'Rendered advertising DOM/iframe found' });
  }
}

fs.writeFileSync('qa/adsense-audit.json', JSON.stringify(report, null, 2));
console.log({ mode: LIVE ? 'live' : 'dist', checked: report.checked, eligible: report.eligibleRoutes, errors: report.errors.length, warnings: report.warnings.length, adsTxt: report.adsTxt });
if (report.errors.length) console.log(report.errors.slice(0, 20));
