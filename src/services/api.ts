import { API_CONFIG, WP_API } from '../config';

interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
}

function buildUrl(base: string, params?: Record<string, string | number | boolean | undefined>): string {
  const url = new URL(base);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        url.searchParams.set(key, String(value));
      }
    });
  }
  return url.toString();
}

function getWcAuthParams(): Record<string, string> {
  if (!API_CONFIG.wcKey || !API_CONFIG.wcSecret) return {};
  return {
    consumer_key: API_CONFIG.wcKey,
    consumer_secret: API_CONFIG.wcSecret,
  };
}

function getAuthHeaders(): Record<string, string> {
  const token = localStorage.getItem('navcci-jwt');
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

export async function wcGet<T>(endpoint: string, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
  const allParams = { ...getWcAuthParams(), ...params };
  const url = buildUrl(`${WP_API.wc}${endpoint}`, allParams);
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' } });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WC API error: ${res.status}`);
  }
  return res.json();
}

export async function wcStoreGet<T>(endpoint: string, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
  const url = buildUrl(`${WP_API.wcStore}${endpoint}`, params);
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WC Store API error: ${res.status}`);
  }
  return res.json();
}

export async function wcStorePost<T>(endpoint: string, body?: unknown): Promise<T> {
  const url = `${WP_API.wcStore}${endpoint}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WC Store API error: ${res.status}`);
  }
  return res.json();
}

export async function wpGet<T>(endpoint: string, params?: Record<string, string | number>): Promise<T> {
  const url = buildUrl(`${WP_API.wp}${endpoint}`, params);
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WP API error: ${res.status}`);
  }
  return res.json();
}

export async function wpPost<T>(endpoint: string, body?: unknown): Promise<T> {
  const url = `${WP_API.wp}${endpoint}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WP API error: ${res.status}`);
  }
  return res.json();
}

export async function wpPostNoAuth<T>(endpoint: string, body?: unknown): Promise<T> {
  const url = `${WP_API.wp}${endpoint}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WP API error: ${res.status}`);
  }
  return res.json();
}

export async function jwtPost<T>(endpoint: string, body?: unknown): Promise<T> {
  const url = `${WP_API.jwt}${endpoint}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `JWT API error: ${res.status}`);
  }
  return res.json();
}
