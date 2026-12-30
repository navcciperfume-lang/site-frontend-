import { useState, useEffect } from 'react';
import { siteConfig as staticSiteConfig } from '../data/site';
import type { SiteConfig } from '../types';
import { API_CONFIG } from '../config';
import { fetchWithTimeout } from '../services/http';

const WP_API = `${API_CONFIG.baseUrl}/wp-json/navcci/v1`;
const CACHE_TTL = 5 * 60 * 1000;

let cached: { config: SiteConfig; at: number } | null = null;

export function useSiteConfig(): SiteConfig {
  const [config, setConfig] = useState<SiteConfig>(() =>
    cached && Date.now() - cached.at < CACHE_TTL ? cached.config : staticSiteConfig,
  );

  useEffect(() => {
    let cancelled = false;
    if (cached && Date.now() - cached.at < CACHE_TTL) return;

    async function load() {
      try {
        const res = await fetchWithTimeout(`${WP_API}/site-config`, { cache: 'no-store' }, 8000);
        if (!res.ok) return;
        const data = await res.json();

        if (cancelled) return;

        setConfig(prev => {
          const next: SiteConfig = {
            ...prev,
            brandName: data.brandName || prev.brandName,
            tagline: data.tagline || prev.tagline,
            promoText: data.announcement || prev.promoText,
            copyright: data.copyright || prev.copyright,
            emailPlaceholder: data.emailPlaceholder || prev.emailPlaceholder,
            emailCta: data.emailCta || prev.emailCta,
            heroVideo: data.heroVideoUrl || prev.heroVideo,
            promoVideo: data.heroVideoUrl || prev.promoVideo,
          };
          cached = { config: next, at: Date.now() };
          return next;
        });
      } catch {
        // Use static config as fallback (backend unreachable / timed out)
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  return config;
}
