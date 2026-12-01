import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://footycompass.com';
const routeData = JSON.parse(await fs.readFile(path.join(ROOT, 'src/data/routes.json'), 'utf8'));

function fileFor(routePath) {
  if (routePath === '/') return path.join(DIST, 'index.html');
  if (routePath === '/404') return path.join(DIST, '404.html');
  return path.join(DIST, routePath.replace(/^\//, ''), 'index.html');
}

function cleanHref(href) {
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return null;
  try {
    const url = new URL(href, SITE);
    if (url.origin !== SITE) return { external: href };
    return { path: decodeURIComponent(url.pathname), query: url.search };
  } catch {
    return null;
  }
}

function targetExists(internalPath) {
  if (internalPath === '/') return fs.stat(path.join(DIST, 'index.html')).then(() => true).catch(() => false);
  if (/^\/(assets|fonts|brand|data)\//.test(internalPath) || /\.[a-z0-9]+$/i.test(internalPath)) {
    return fs.stat(path.join(DIST, internalPath)).then((stat) => stat.isFile()).catch(() => false);
  }
  return fs.stat(fileFor(internalPath)).then(() => true).catch(() => false);
}

const redirects = new Map();
const wildcardRedirects = [];
const redirectText = await fs.readFile(path.join(DIST, '_redirects'), 'utf8').catch(() => '');
for (const line of redirectText.split('\n')) {
  const parts = line.trim().split(/\s+/);
  if (parts.length < 3) continue;
  if (parts[0].endsWith('/*')) wildcardRedirects.push(parts[0].slice(0, -1));
  else redirects.set(parts[0], parts[1]);
}

function hasRedirect(internalPath) {
  return redirects.has(internalPath) || wildcardRedirects.some((prefix) => internalPath.startsWith(prefix));
}

const sitemapText = await fs.readFile(path.join(DIST, 'sitemap.xml'), 'utf8').catch(() => '');
const sitemapUrls = new Set([...sitemapText.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]));
const titles = new Map();
const descriptions = new Map();
const report = { checked: 0, errors: [], warnings: [], internalLinks: { checked: 0, missing: [] }, externalLinks: new Set(), jsonLdErrors: [], duplicateTitles: [], duplicateDescriptions: [], sitemap: { count: sitemapUrls.size } };

for (const route of routeData.routes) {
  const file = fileFor(route.path);
  let html;
  try {
    html = await fs.readFile(file, 'utf8');
  } catch {
    report.errors.push({ route: route.path, error: 'Missing prerendered file' });
    continue;
  }
  report.checked += 1;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] || '';
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] || '';
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] || '';
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1] || '';
  const h1Count = (html.match(/<h1\b/g) || []).length;
  const expectedCanonical = `${SITE}${route.path}`;
  if (!title) report.errors.push({ route: route.path, error: 'Missing title' });
  if (!description) report.errors.push({ route: route.path, error: 'Missing description' });
  if (!canonical) report.errors.push({ route: route.path, error: 'Missing canonical' });
  if (canonical && canonical !== expectedCanonical) report.errors.push({ route: route.path, error: `Canonical mismatch: ${canonical} !== ${expectedCanonical}` });
  if (h1Count !== 1) report.warnings.push({ route: route.path, warning: `H1 count ${h1Count}` });
  if (route.indexable === false) {
    if (!/noindex/i.test(robots)) report.errors.push({ route: route.path, error: 'Expected noindex robots meta' });
    if (sitemapUrls.has(expectedCanonical)) report.errors.push({ route: route.path, error: 'Noindex route appears in sitemap' });
  } else if (/noindex/i.test(robots)) {
    report.errors.push({ route: route.path, error: 'Indexable route has noindex robots meta' });
  }
  if (route.indexable !== false && !sitemapUrls.has(expectedCanonical)) report.errors.push({ route: route.path, error: 'Indexable route missing from sitemap' });
  if (title) {
    if (!titles.has(title)) titles.set(title, []);
    titles.get(title).push(route.path);
  }
  if (description) {
    if (!descriptions.has(description)) descriptions.set(description, []);
    descriptions.get(description).push(route.path);
  }
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(match[1]);
    } catch {
      report.jsonLdErrors.push({ route: route.path, error: 'Invalid JSON-LD' });
    }
  }
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]*)"/g)) {
    const href = match[1];
    const parsed = cleanHref(href);
    if (!parsed) continue;
    if (parsed.external) {
      report.externalLinks.add(parsed.external);
      continue;
    }
    report.internalLinks.checked += 1;
    if (!(await targetExists(parsed.path)) && !hasRedirect(parsed.path)) {
      report.internalLinks.missing.push({ route: route.path, href });
    }
  }
}

for (const [title, routes] of titles) if (routes.length > 1) report.duplicateTitles.push({ title, routes });
for (const [description, routes] of descriptions) if (routes.length > 1) report.duplicateDescriptions.push({ description, routes });
if (report.internalLinks.missing.length) report.errors.push({ route: 'site', error: `${report.internalLinks.missing.length} internal links missing` });
if (report.duplicateTitles.length) report.warnings.push({ route: 'site', warning: `${report.duplicateTitles.length} duplicate titles` });
if (report.duplicateDescriptions.length) report.warnings.push({ route: 'site', warning: `${report.duplicateDescriptions.length} duplicate descriptions` });
if (report.jsonLdErrors.length) report.errors.push({ route: 'site', error: `${report.jsonLdErrors.length} invalid JSON-LD blocks` });

const output = {
  generatedAt: new Date().toISOString(),
  ...report,
  externalLinks: [...report.externalLinks],
};
await fs.mkdir(path.join(ROOT, 'qa'), { recursive: true });
await fs.writeFile(path.join(ROOT, 'qa/site-audit.json'), JSON.stringify(output, null, 2));
console.log(JSON.stringify({
  checked: output.checked,
  errors: output.errors.length,
  warnings: output.warnings.length,
  internalLinksChecked: output.internalLinks.checked,
  missingInternalLinks: output.internalLinks.missing.length,
  externalLinks: output.externalLinks.length,
  jsonLdErrors: output.jsonLdErrors.length,
  duplicateTitles: output.duplicateTitles.length,
  duplicateDescriptions: output.duplicateDescriptions.length,
  sitemap: output.sitemap,
}, null, 2));
if (output.errors.length) {
  console.error(JSON.stringify(output.errors.slice(0, 10), null, 2));
  process.exitCode = 1;
}
