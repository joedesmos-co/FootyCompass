import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const SITE_URL = 'https://footycompass.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/brand/og.png`;

function upsertMeta(attribute, key, content) {
  if (content === undefined || content === null) return;
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

function canonicalFor(pathname) {
  if (!pathname || pathname === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${pathname.replace(/\/+$/, '')}`;
}

export default function Seo({ title, description, path, image, type = 'website', noindex = false, jsonLd = null }) {
  const location = useLocation();
  const canonicalPath = path || location.pathname;
  const fullTitle = title
    ? title.includes('FootyCompass')
      ? title
      : `${title} | FootyCompass`
    : 'FootyCompass — Football is bigger than 90 minutes';
  const canonical = canonicalFor(canonicalPath);
  const ogImage = image || DEFAULT_OG_IMAGE;

  useEffect(() => {
    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1');
    upsertLink('canonical', canonical);
    upsertMeta('property', 'og:site_name', 'FootyCompass');
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('property', 'og:image:alt', 'FootyCompass — football discovery');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);
  }, [fullTitle, description, canonical, ogImage, type, noindex]);

  if (!jsonLd) return null;
  const payload = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
  return (
    <>
      {payload.map((item, index) => (
        <script
          key={`jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
