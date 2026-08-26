export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_WP_URL || 'http://navcci.local',
  wcKey: import.meta.env.VITE_WC_CONSUMER_KEY || '',
  wcSecret: import.meta.env.VITE_WC_CONSUMER_SECRET || '',
  jwtSecret: import.meta.env.VITE_JWT_SECRET_KEY || '',
} as const;

export const WP_API = {
  wc: `${API_CONFIG.baseUrl}/wp-json/wc/v3`,
  wcStore: `${API_CONFIG.baseUrl}/wp-json/wc/store/v1`,
  wp: `${API_CONFIG.baseUrl}/wp-json/wp/v2`,
  jwt: `${API_CONFIG.baseUrl}/wp-json/jwt-auth/v1`,
} as const;
