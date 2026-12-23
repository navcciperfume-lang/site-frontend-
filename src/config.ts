export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_WP_URL || 'http://navcci.local',
} as const;

export const WP_API = {
  wcStore: `${API_CONFIG.baseUrl}/wp-json/wc/store/v1`,
  wp: `${API_CONFIG.baseUrl}/wp-json/wp/v2`,
  jwt: `${API_CONFIG.baseUrl}/wp-json/jwt-auth/v1`,
  navcci: `${API_CONFIG.baseUrl}/wp-json/navcci/v1`,
} as const;
