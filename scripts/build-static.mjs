import fs from 'node:fs/promises';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { chromium } from 'playwright';
import { injectAdsense, isAdEligible, stripAdsense } from './adsense.mjs';

const AD_BLOCK_PATTERNS = [
  '**/pagead2.googlesyndication.com/**',
  '**/googleads.g.doubleclick.net/**',
  '**/fundingchoicesmessages.google.com/**',
  '**/googletagservices.com/**',
  '**/adservice.google.com/**',
  '**/tpc.googlesyndication.com/**',
];

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const BASE = 'http://127.0.0.1:4174';
const SITE = 'https://footycompass.com';
const TODAY = '2026-11-29';

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForServer(url, timeout = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // retry
    }
    await wait(200);
  }
  throw new Error('Preview server did not start');
}

function routeToFile(routePath) {
  if (routePath === '/') return path.join(DIST, 'index.html');
  if (routePath === '/404') return path.join(DIST, '404.html');
  return path.join(DIST, routePath.replace(/^\//, ''), 'index.html');
}

function escapeXml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

async function main() {
  await fs.access(DIST);
  // The prerendered HTML already paints the page. Preloading every page/data
  // chunk makes the initial route wait on the full football dataset. Keep only
  // the runtime, vendor and main entry preloads; the router fetches page chunks
  // on demand.
  const htmlPath = path.join(DIST, 'index.html');
  const html = await fs.readFile(htmlPath, 'utf8');
  const stripped = html.replace(/<link rel="modulepreload"[^>]*>/g, (tag) => (/rolldown-runtime|\/vendor-|\/index-/.test(tag) ? tag : ''));
  await fs.writeFile(htmlPath, stripped);
  execFileSync(process.execPath, ['scripts/build-routes.mjs'], { stdio: 'inherit' });
  execFileSync(process.execPath, ['scripts/build-layout-index.mjs'], { stdio: 'inherit' });
  execFileSync(process.execPath, ['scripts/build-player-stats-shards.mjs'], { stdio: 'inherit' });
  execFileSync(process.execPath, ['scripts/build-player-extract-shards.mjs'], { stdio: 'inherit' });
  execFileSync(process.execPath, ['scripts/build-club-extract-shards.mjs'], { stdio: 'inherit' });
  execFileSync(process.execPath, ['scripts/build-experience-data.mjs'], { stdio: 'inherit' });
  const routeData = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/routes.json'), 'utf8'));
  const routes = routeData.routes;
  const portraits = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/playerPortraits.json'), 'utf8'));

  // Keep the downloadable dataset identical to the runtime snapshot.
  await fs.mkdir(path.join(DIST, 'data'), { recursive: true });
  await fs.copyFile(path.join(ROOT, 'src/data/football.json'), path.join(DIST, 'data/football.json'));

  let server = null;
  async function startServer() {
    server = spawn(process.execPath, ['scripts/serve.mjs', 'dist', '4174'], {
      cwd: ROOT,
      env: { ...process.env, SPA_FALLBACK: '1' },
      stdio: 'ignore',
    });
    await waitForServer(BASE);
    return server;
  }
  async function restartServer() {
    try { server?.kill('SIGTERM'); } catch { /* already gone */ }
    await startServer();
  }
  await startServer();
  const browser = await chromium.launch();
  const report = { generatedAt: new Date().toISOString(), routes: routes.length, errors: [], missingH1: [], missingCanonical: [], files: [] };
  const concurrency = 5;
  const pages = await Promise.all(
    Array.from({ length: concurrency }, async () => {
      const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
      for (const pattern of AD_BLOCK_PATTERNS) {
        await page.route(pattern, (route) => route.fulfill({ status: 200, contentType: 'application/javascript', body: '/* advertising blocked during prerender */' }));
      }
      return page;
    }),
  );

  async function writeRoute(page, route) {
    const routeErrors = [];
    const onConsole = (message) => {
      if (message.type() === 'error') routeErrors.push(message.text());
    };
    const onPageError = (error) => routeErrors.push(`PAGEERROR ${error.message}`);
    page.on('console', onConsole);
    page.on('pageerror', onPageError);
    try {
      let response;
      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          response = await page.goto(`${BASE}${route.path}`, { waitUntil: 'domcontentloaded', timeout: 45000 });
          break;
        } catch (error) {
          if (attempt === 0 && /ERR_CONNECTION_REFUSED/.test(error.message)) {
            await restartServer();
            continue;
          }
          throw error;
        }
      }
      await page.waitForFunction(() => window.__FOOTYCOMPASS_READY__ === true, { timeout: 45000 });
      const expectedCanonical = `${SITE}${route.path === '/' ? '/' : route.path}`;
      await page.waitForFunction((expected) => document.querySelector('link[rel="canonical"]')?.href === expected, expectedCanonical, { timeout: 45000 }).catch(() => {});
      await page.waitForFunction(() => Boolean(document.querySelector('h1')), { timeout: 20000 }).catch(() => {});
      await page.waitForTimeout(30);
      const rawHtml = (await page.content()).replaceAll(`${BASE}/`, '/').replaceAll(BASE, '');
      // Vite injects modulepreload links for every lazy page/data chunk. The
      // HTML is already prerendered, so these only delay first paint. Strip them
      // from every route and let the router fetch the chunks it needs.
      let html = rawHtml.replace(/<link[^>]+rel="modulepreload"[^>]*>/g, '');
      const embeddedProfile = rawHtml.match(/<script id="flair-profile-data" type="application\/json">([\s\S]*?)<\/script>/)?.[1];
      if (embeddedProfile) html = html.replace('</head>', `<script>window.__FLAIR_PROFILE__=${embeddedProfile};</script></head>`);
      const playerId = route.path.match(/^\/players\/([^/]+)$/)?.[1];
      const portrait = playerId ? portraits.players?.[decodeURIComponent(playerId)] : null;
      if (portrait?.file) html = html.replace('</head>', `<link rel="preload" as="image" href="${portrait.file}" fetchpriority="high"></head>`);
      html = stripAdsense(html);
      if (isAdEligible(route)) html = injectAdsense(html);
      const file = routeToFile(route.path);
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(file, html);
      const status = response?.status() || 0;
      if (status >= 400 && route.path !== '/404') routeErrors.push(`HTTP ${status}`);
      report.missingH1 = report.missingH1.filter((item) => item !== route.path);
      report.missingCanonical = report.missingCanonical.filter((item) => item !== route.path);
      report.files = report.files.filter((item) => item.path !== route.path);
      if (!html.includes('<h1')) report.missingH1.push(route.path);
      if (!html.includes('rel="canonical"')) report.missingCanonical.push(route.path);
      report.files.push({ path: route.path, bytes: Buffer.byteLength(html) });
    } catch (error) {
      routeErrors.push(error.message);
    } finally {
      page.off('console', onConsole);
      page.off('pageerror', onPageError);
    }
    const expectedErrors = route.path === '/404'
      ? routeErrors.filter((message) => /Failed to load resource: the server responded with a status of 404/.test(message))
      : [];
    const advertisingEnvironmentErrors = routeErrors.filter((message) => /googlesyndication|adsbygoogle|show_ads_impl|no_div/i.test(message));
    return { path: route.path, errors: routeErrors.filter((message) => !expectedErrors.includes(message) && !advertisingEnvironmentErrors.includes(message)) };
  }

  async function prerenderPage(page, work) {
    for (const route of work) {
      const result = await writeRoute(page, route);
      if (result.errors.length) report.errors.push(result);
    }
  }

  try {
    await waitForServer(BASE);
    await Promise.all(
      pages.map((page, index) => prerenderPage(page, routes.filter((_, routeIndex) => routeIndex % concurrency === index))),
    );
    const failedPaths = [...new Set(report.errors.map((entry) => entry.path))];
    if (failedPaths.length) {
      report.errors = report.errors.filter((entry) => !failedPaths.includes(entry.path));
      const retryPage = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
      for (const routePath of failedPaths) {
        const route = routes.find((item) => item.path === routePath);
        if (!route) continue;
        const result = await writeRoute(retryPage, route);
        if (result.errors.length) report.errors.push(result);
      }
      await retryPage.close().catch(() => {});
    }
  } finally {
    await Promise.all(pages.map((page) => page.close().catch(() => {})));
    await browser.close().catch(() => {});
    server?.kill('SIGTERM');
    await wait(300);
  }

  // Sitemap: only indexable, generated routes.
  const indexable = routes.filter((route) => route.indexable !== false);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable
    .map((route) => `  <url>\n    <loc>${escapeXml(`${SITE}${route.path === '/' ? '/' : route.path}`)}</loc>\n    <lastmod>${TODAY}</lastmod>\n    <changefreq>${route.changefreq || 'monthly'}</changefreq>\n    <priority>${route.priority ?? 0.5}</priority>\n  </url>`)
    .join('\n')}\n</urlset>\n`;
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemap);

  await fs.writeFile(
    path.join(DIST, 'robots.txt'),
    `User-agent: *\nAllow: /\nDisallow: /search\nDisallow: /404\nDisallow: /*?*\n\nSitemap: ${SITE}/sitemap.xml\n`,
  );

  // Legacy redirects. Concrete redirects come first; wildcard fallbacks last.
  const legacy = JSON.parse(await fs.readFile(path.join(ROOT, 'scripts/data/legacy-redirects.json'), 'utf8'));
  const redirectLines = [];
  const add = (from, to, code = 301) => redirectLines.push(`${from} ${to} ${code}`);
  for (const item of legacy.players) add(`/player/${item.from}`, `/players/${item.to}`);
  for (const item of legacy.clubs) add(`/team/${item.from}`, item.players >= 3 ? `/clubs/${item.to}` : '/explore/clubs');
  for (const item of legacy.leagues) add(`/league/${item.from}`, `/leagues/${item.to}`);
  add('/browse', '/explore');
  add('/teams', '/explore/clubs');
  add('/leagues', '/explore/leagues');
  add('/league/international', '/explore/leagues');
  add('/quiz', '/play');
  add('/club-quiz', '/play/club-mastery');
  add('/daily', '/play/daily');
  add('/collections', '/learn');
  add('/learning-paths', '/learn');
  add('/national-teams', '/explore');
  add('/world-cup', '/learn/history/world-cup-heroes');
  add('/hubs', '/learn');
  add('/compare', '/explore/players');
  add('/compare-clubs', '/explore/clubs');
  add('/saved', '/tools');
  add('/profile', '/');
  add('/onboarding', '/');
  add('/editorial-policy', '/editorial');
  add('/privacy-policy', '/privacy');
  add('/terms-of-use', '/terms');
  add('/data-sources', '/sources');
  add('/about-us', '/about');
  add('/contact-us', '/contact');
  add('/starting-xi', '/tools/xi-builder');
  add('/dream-team', '/tools/dream-team');
  add('/player/*', '/explore/players');
  add('/team/*', '/explore/clubs');
  add('/league/*', '/explore/leagues');
  add('/collections/*', '/learn');
  add('/learning-paths/*', '/learn');
  add('/national-teams/*', '/explore');
  add('/world-cup/*', '/learn/history/world-cup-heroes');
  add('/hubs/quizzes/*', '/play');
  add('/hubs/learn/*', '/learn');
  add('/hubs/*', '/explore');
  add('/compare/*', '/explore/players');
  add('/compare-clubs/*', '/explore/clubs');
  await fs.writeFile(path.join(DIST, '_redirects'), `${[...new Set(redirectLines)].join('\n')}\n`);

  await fs.writeFile(
    path.join(DIST, '_headers'),
    `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/brand/*
  Cache-Control: public, max-age=31536000, immutable

/data/*
  Cache-Control: public, max-age=3600

/index.html
  Cache-Control: public, max-age=0, must-revalidate

/sitemap.xml
  Cache-Control: public, max-age=0, must-revalidate

/robots.txt
  Cache-Control: public, max-age=0, must-revalidate

/ads.txt
  Content-Type: text/plain; charset=utf-8
  Cache-Control: public, max-age=0, must-revalidate
`,
  );

  await fs.mkdir(path.join(ROOT, 'qa'), { recursive: true });
  await fs.writeFile(path.join(ROOT, 'qa/prerender-report.json'), JSON.stringify(report, null, 2));

  console.log(`Prerendered ${report.files.length}/${routes.length} routes.`);
  if (report.errors.length) {
    console.error('Route errors:', JSON.stringify(report.errors, null, 2));
    process.exitCode = 1;
  }
  if (report.missingH1.length) console.warn('Missing h1:', report.missingH1.slice(0, 20));
  if (report.missingCanonical.length) console.warn('Missing canonical:', report.missingCanonical.slice(0, 20));
  console.log(`Sitemap: ${indexable.length} indexable URLs.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
