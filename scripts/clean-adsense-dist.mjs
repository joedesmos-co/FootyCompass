/**
 * Remove any advertising DOM/script artefacts from an already-built dist and
 * re-inject the AdSense script only on eligible routes.
 *
 * Run: node scripts/clean-adsense-dist.mjs [--routes=.cache/commercial-routes.json]
 */
import fs from 'node:fs';
import path from 'node:path';
import { injectAdsense, isAdEligible, stripAdsense } from './adsense.mjs';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const routesArg = process.argv.find((arg) => arg.startsWith('--routes='));
const routesFile = routesArg ? routesArg.slice('--routes='.length) : 'src/data/routes.json';
const routes = JSON.parse(fs.readFileSync(path.join(ROOT, routesFile), 'utf8')).routes;
const routeByPath = new Map(routes.map((route) => [route.path, route]));

function relativeRoute(file) {
  const relative = path.relative(DIST, file).split(path.sep).join('/');
  if (relative === 'index.html') return '/';
  if (relative === '404.html') return '/404';
  if (relative.endsWith('/index.html')) return `/${relative.slice(0, -'index.html'.length).replace(/\/$/, '')}`;
  return null;
}
function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file, out);
    else if (entry.name.endsWith('.html')) out.push(file);
  }
  return out;
}

let cleaned = 0;
let injected = 0;
for (const file of walk(DIST)) {
  const routePath = relativeRoute(file);
  const route = routePath ? routeByPath.get(routePath) : null;
  const before = fs.readFileSync(file, 'utf8');
  let after = stripAdsense(before);
  if (route && isAdEligible(route)) {
    after = injectAdsense(after);
    injected += 1;
  }
  if (after !== before) {
    fs.writeFileSync(file, after);
    cleaned += 1;
  }
}
console.log({ cleaned, injected, routes: routes.length });
