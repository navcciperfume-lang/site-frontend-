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

function getAuthHeaders(): Record<string, string> {
  const token = localStorage.getItem('navcci-jwt') || sessionStorage.getItem('navcci-jwt');
  if (!token) return {};
  return { Authorization: `Bearer ${token}` };
}

export async function navcciGet<T>(endpoint: string, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
  const url = buildUrl(`${WP_API.navcci}${endpoint}`, params);
  // Account/order data is per-user and must never be served from a cache.
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    cache: 'no-store',
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `NAVCCI API error: ${res.status}`);
  }
  return res.json();
}

export async function navcciPost<T>(endpoint: string, body?: unknown): Promise<T> {
  const url = `${WP_API.navcci}${endpoint}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `NAVCCI API error: ${res.status}`);
  }
  return res.json();
}

export async function navcciDelete<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${WP_API.navcci}${endpoint}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
  });
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `NAVCCI API error: ${res.status}`);
  }
  return res.status === 204 ? ({} as T) : res.json();
}

// --- WooCommerce Store API session -----------------------------------------
// The storefront runs cross-origin without WordPress login cookies, so the
// Store API cart session is carried by the `Cart-Token` response header. Sending
// a valid Cart-Token back authenticates the cart for writes (WooCommerce skips
// the nonce check when a cart token is present). The token is rotated by
// WooCommerce; every response is checked for a fresh one.

const CART_TOKEN_KEY = 'navcci-cart-token';

function getCartToken(): string | null {
  try {
    return window.localStorage.getItem(CART_TOKEN_KEY);
  } catch {
    return null;
  }
}

function setCartToken(token: string | null) {
  try {
    if (token) window.localStorage.setItem(CART_TOKEN_KEY, token);
    else window.localStorage.removeItem(CART_TOKEN_KEY);
  } catch {
    // storage unavailable (private mode, etc.)
  }
}

interface WcStoreRequestOptions {
  method?: string;
  body?: unknown;
  params?: Record<string, string | number | boolean | undefined>;
  retry?: boolean;
}

async function wcStoreRequest<T>(endpoint: string, options: WcStoreRequestOptions = {}): Promise<T> {
  const url = buildUrl(`${WP_API.wcStore}${endpoint}`, options.params);
  const method = options.method || 'GET';

  const send = async (): Promise<Response> => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    };
    const token = getCartToken();
    if (token) headers['Cart-Token'] = token;

    const res = await fetch(url, {
      method,
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });

    const nextToken = res.headers.get('Cart-Token');
    if (nextToken) setCartToken(nextToken);
    return res;
  };

  let res = await send();

  // An expired/invalid cart token makes a write fall back to the nonce path and
  // fail with 401/403. Start a fresh Store API session (GET /cart returns a new
  // Cart-Token) and retry the write once.
  if (
    !res.ok &&
    method !== 'GET' &&
    options.retry !== false &&
    (res.status === 401 || res.status === 403) &&
    getCartToken()
  ) {
    setCartToken(null);
    await wcStoreRequest('/cart', { retry: false }).catch(() => undefined);
    res = await send();
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WC Store API error: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function wcStoreGet<T>(endpoint: string, params?: Record<string, string | number | boolean | undefined>): Promise<T> {
  return wcStoreRequest<T>(endpoint, { params });
}

export async function wcStorePost<T>(endpoint: string, body?: unknown): Promise<T> {
  return wcStoreRequest<T>(endpoint, { method: 'POST', body: body ?? {} });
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
