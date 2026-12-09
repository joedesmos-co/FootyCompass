export const ADSENSE_CLIENT = 'ca-pub-8017727208750483';
export const ADSENSE_SCRIPT = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>`;

/**
 * Conservative advertising eligibility. The AdSense script is only written
 * into substantial public pages. Legal, trust, navigation, search, error,
 * game, tool, squad-profile and all design-lab routes stay ad-free.
 */
const ELIGIBLE_TYPES = new Set(['home', 'club', 'player', 'article', 'league']);

export function isAdEligible(route) {
  if (!route || route.adEligible === false) return false;
  if (route.indexable === false) return false;
  return ELIGIBLE_TYPES.has(route.type);
}

export function stripAdsense(html) {
  return html.replace(/<script[^>]+adsbygoogle\.js\?client=[^>]+><\/script>\s*/g, '');
}

export function injectAdsense(html) {
  if (!html || html.includes(`adsbygoogle.js?client=${ADSENSE_CLIENT}`)) return html;
  return html.replace('</head>', `${ADSENSE_SCRIPT}\n</head>`);
}

export function adsenseScriptCount(html) {
  return (html.match(/adsbygoogle\.js\?client=ca-pub-8017727208750483/g) || []).length;
}
