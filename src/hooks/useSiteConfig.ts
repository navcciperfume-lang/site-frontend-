import { useState, useEffect } from 'react';
import { siteConfig as staticSiteConfig } from '../data/site';
import type { SiteConfig } from '../types';
import { API_CONFIG } from '../config';

const WP_API = `${API_CONFIG.baseUrl}/wp-json/navcci/v1`;

export function useSiteConfig(): SiteConfig {
  const [config, setConfig] = useState<SiteConfig>(staticSiteConfig);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(`${WP_API}/site-config`, { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();

        if (cancelled) return;

        setConfig(prev => ({
          ...prev,
          brandName: data.brandName || prev.brandName,
          tagline: data.tagline || prev.tagline,
          promoText: data.announcement || prev.promoText,
          copyright: data.copyright || prev.copyright,
          emailPlaceholder: data.emailPlaceholder || prev.emailPlaceholder,
          emailCta: data.emailCta || prev.emailCta,
          heroVideo: data.heroVideoUrl || prev.heroVideo,
          promoVideo: data.heroVideoUrl || prev.promoVideo,
        }));
      } catch {
        // Use static config as fallback
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  return config;
}
