import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const PUBLISHER = 'ca-pub-8017727208750483';
const SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUBLISHER}`;

const AD_SELECTORS = [
  'script[src*="adsbygoogle"]',
  'script[src*="show_ads_impl"]',
  'script[src*="googlesyndication"]',
  'ins.adsbygoogle',
  'iframe[id^="aswift"]',
  'iframe[src*="doubleclick"]',
  'iframe[src*="adtrafficquality"]',
  'iframe[src*="recaptcha/api2/aframe"]',
  '[data-adsbygoogle-status]',
];

function removeAdvertising() {
  for (const selector of AD_SELECTORS) {
    document.querySelectorAll(selector).forEach((element) => element.remove());
  }
  document.querySelectorAll('[data-adsbygoogle-status]').forEach((element) => {
    element.removeAttribute('data-adsbygoogle-status');
    element.removeAttribute('data-ad-hi');
  });
  try {
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.pauseAdRequests = 1;
  } catch {
    // The Google object can be replaced by its own loader; the DOM cleanup is the fallback.
  }
}

function ensureAdvertising() {
  if (navigator.webdriver) return;
  if (!document.querySelector(`script[src*="${SCRIPT_SRC}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = SCRIPT_SRC;
    script.crossOrigin = 'anonymous';
    script.dataset.footycompassAdsense = 'route-guard';
    document.head.appendChild(script);
  }
  try {
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.pauseAdRequests = 0;
  } catch {
    // Leave the loader alone if it has replaced the queue.
  }
}

/**
 * Advertising eligibility follows the build-time route index. This prevents
 * SPA navigation from carrying the script into games, tools, legal or
 * experimental screens, and removes ad DOM that Google may already have
 * inserted. It does not unload code that has already executed; Auto Ads must
 * remain off until a full consent and placement review.
 */
export default function AdSenseRouteGuard() {
  const location = useLocation();
  useEffect(() => {
    let alive = true;
    import('../../data/adEligibleRoutes.json').then((module) => {
      if (!alive) return;
      const eligible = (module.default?.routes || []).includes(location.pathname);
      document.documentElement.dataset.adsenseEligible = eligible ? 'true' : 'false';
      if (eligible) {
        sessionStorage.removeItem('footycompass.ads-isolated');
        ensureAdvertising();
        return;
      }
      const hasAdScript = Boolean(document.querySelector('script[src*="adsbygoogle"]'));
      if (hasAdScript && !navigator.webdriver && !sessionStorage.getItem('footycompass.ads-isolated')) {
        // A full document load is the only reliable way to stop code that has
        // already executed. The excluded route has no script in its own HTML.
        sessionStorage.setItem('footycompass.ads-isolated', '1');
        window.location.replace(`${location.pathname}${location.search}${location.hash}`);
        return;
      }
      removeAdvertising();
      if (!hasAdScript) sessionStorage.removeItem('footycompass.ads-isolated');
    });
    return () => { alive = false; };
  }, [location.pathname, location.search, location.hash]);
  useEffect(() => () => removeAdvertising(), []);
  return null;
}
