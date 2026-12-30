import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
}

const SITE_NAME = 'NAVCCI';
const DEFAULT_DESCRIPTION = 'Discover luxury fragrances crafted for the discerning few. Rare ingredients, exceptional longevity, timeless elegance.';
const DEFAULT_IMAGE = '/images/og-image.png';

function setMeta(property: string, content: string) {
  let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.querySelector(`meta[name="${property}"]`) as HTMLMetaElement | null;
  }
  if (el) {
    el.setAttribute('content', content);
  }
}

export function SEO({ title, description, image, url, type = 'website' }: SEOProps) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `NAVCCI — Private Luxury Fragrances`;
  const desc = description || DEFAULT_DESCRIPTION;
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://navcci.com';
  const img = new URL(image || DEFAULT_IMAGE, origin).href;
  const canonical = url || (typeof window !== 'undefined' ? window.location.href : '');

  useEffect(() => {
    document.title = fullTitle;
    setMeta('description', desc);
    setMeta('og:title', fullTitle);
    setMeta('og:description', desc);
    setMeta('og:image', img);
    setMeta('og:url', canonical);
    setMeta('og:type', type);
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', desc);
    setMeta('twitter:image', img);

    const canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonicalEl) {
      canonicalEl.href = canonical;
    }
  }, [fullTitle, desc, img, canonical, type]);

  return null;
}
