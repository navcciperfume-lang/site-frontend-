import { siteConfig } from '../data/site';
import type { SiteConfig } from '../types';

export function useSiteConfig(): SiteConfig {
  return siteConfig;
}
