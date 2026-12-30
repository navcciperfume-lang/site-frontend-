import { API_CONFIG, WP_API } from '../config';
import { fetchWithTimeout } from './http';

const READ_TIMEOUT = 12000;
const WRITE_TIMEOUT = 20000;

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
  const res = await fetchWithTimeout(url, {
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    cache: 'no-store',
  }, READ_TIMEOUT);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `NAVCCI API error: ${res.status}`);
  }
  return res.json();
}

export async function navcciPost<T>(endpoint: string, body?: unknown): Promise<T> {
  const url = `${WP_API.navcci}${endpoint}`;
  const res = await fetchWithTimeout(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: body ? JSON.stringify(body) : undefined,
  }, WRITE_TIMEOUT);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `NAVCCI API error: ${res.status}`);
  }
  return res.json();
}

export async function navcciDelete<T>(endpoint: string): Promise<T> {
  const res = await fetchWithTimeout(`${WP_API.navcci}${endpoint}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
  }, READ_TIMEOUT);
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

function decodeServerText(value: string): string {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#0?39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Server-side address validation messages (e.g. "The provided state (NEW DELHI)
// is not valid...") are accurate but not customer friendly. Translate the known
// ones into the same wording the form uses.
function humanizeValidationMessage(raw: string): string {
  if (/provided state/i.test(raw)) return 'Please select a valid state from the list.';
  if (/postcode|zip code/i.test(raw)) return 'Please enter a valid 6-digit PIN code.';
  if (/phone number/i.test(raw)) return 'Please enter a valid phone number.';
  if (/email address/i.test(raw)) return 'Please enter a valid email address.';
  if (/country code|country is not valid/i.test(raw)) return 'Please select a valid country.';
  return raw;
}

function extractWcErrorMessage(payload: unknown, fallback: string): string {
  if (!payload || typeof payload !== 'object') return fallback;
  const body = payload as { message?: unknown; data?: { params?: unknown; details?: unknown } };
  const base = typeof body.message === 'string' ? decodeServerText(body.message) : fallback;
  if (!base) return fallback;

  const collected: string[] = [];
  const add = (text: unknown) => {
    if (typeof text !== 'string') return;
    const cleaned = decodeServerText(text);
    if (!cleaned) return;
    const lower = cleaned.toLowerCase();
    if (lower === 'invalid parameter.' || lower === 'invalid parameter' || cleaned === base) return;
    collected.push(humanizeValidationMessage(cleaned));
  };

  // WooCommerce puts per-address reasons in data.params (e.g. billing_address ->
  // "The provided state (NEW DELHI) is not valid...") and nested WP_Error detail
  // objects in data.details. Surface those instead of the opaque top-level text.
  const params = body.data?.params;
  if (params && typeof params === 'object') {
    Object.values(params as Record<string, unknown>).forEach((value) => add(value));
  }
  const walk = (node: unknown, depth: number) => {
    if (depth > 4 || !node) return;
    if (Array.isArray(node)) {
      node.forEach((item) => walk(item, depth + 1));
      return;
    }
    if (typeof node === 'object') {
      const rec = node as Record<string, unknown>;
      add(rec.message);
      if (rec.details) walk(rec.details, depth + 1);
      if (rec.data) walk(rec.data, depth + 1);
    }
  };
  walk(body.data?.details, 0);

  const unique = Array.from(new Set(collected));
  if (unique.length === 0) return base;
  if (/^Invalid parameter\(s\)/i.test(base)) return unique.slice(0, 3).join(' ');
  return `${base} ${unique.slice(0, 3).join(' ')}`;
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

    const res = await fetchWithTimeout(url, {
      method,
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    }, method === 'GET' ? READ_TIMEOUT : WRITE_TIMEOUT);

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
    const error = await res.json().catch(() => null);
    throw new Error(extractWcErrorMessage(error, res.statusText || `WC Store API error: ${res.status}`));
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
  const res = await fetchWithTimeout(url, {
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
  }, READ_TIMEOUT);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WP API error: ${res.status}`);
  }
  return res.json();
}

export async function wpPost<T>(endpoint: string, body?: unknown): Promise<T> {
  const url = `${WP_API.wp}${endpoint}`;
  const res = await fetchWithTimeout(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
    body: body ? JSON.stringify(body) : undefined,
  }, WRITE_TIMEOUT);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WP API error: ${res.status}`);
  }
  return res.json();
}

export async function wpPostNoAuth<T>(endpoint: string, body?: unknown): Promise<T> {
  const url = `${WP_API.wp}${endpoint}`;
  const res = await fetchWithTimeout(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  }, WRITE_TIMEOUT);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `WP API error: ${res.status}`);
  }
  return res.json();
}

export async function jwtPost<T>(endpoint: string, body?: unknown): Promise<T> {
  const url = `${WP_API.jwt}${endpoint}`;
  const res = await fetchWithTimeout(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  }, WRITE_TIMEOUT);
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(error.message || `JWT API error: ${res.status}`);
  }
  return res.json();
}
