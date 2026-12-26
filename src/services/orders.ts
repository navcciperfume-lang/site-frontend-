import { wcStoreGet, wcStorePost, navcciGet, navcciPost } from './api';
import type {
  WcCart,
  WcOrder,
  WcStoreAddress,
  WcStoreCheckoutResponse,
  WcStoreOrder,
} from '../types/woocommerce';

export async function getCart(): Promise<WcCart> {
  return wcStoreGet<WcCart>('/cart');
}

export async function addToCart(productId: number, quantity = 1): Promise<WcCart> {
  return wcStorePost<WcCart>('/cart/add-item', {
    id: productId,
    quantity,
  });
}

export async function updateCartItem(key: string, quantity: number): Promise<WcCart> {
  return wcStorePost<WcCart>('/cart/update-item', { key, quantity });
}

export async function removeCartItem(key: string): Promise<WcCart> {
  return wcStorePost<WcCart>('/cart/remove-item', { key });
}

export interface CartLineInput {
  /** WooCommerce numeric product id, or the product slug for items added from static storefront data. */
  id: string | number;
  quantity: number;
}

// The local bag (localStorage) is the source of truth for what the shopper
// wants. Checkout rebuilds the WooCommerce Store API cart from it so prices,
// stock and totals come from the server.
//
// Two problems made the old rebuild flaky:
//   1. Checkout triggers a sync when it mounts and another when "Place Order"
//      is clicked. Both ran at once: each read the same server cart, then the
//      second one tried to remove a cart item key the first had already removed
//      ("Cart item no longer exists or is invalid.") and added items twice.
//   2. Items added from the home page (hero carousel, "Trending Now") carry the
//      product slug as their id instead of the WooCommerce product id, which
//      made checkout reject the bag.
//
// Every rebuild now runs through one promise queue (so two syncs can never
// interleave), reconciles by diffing product ids/quantities instead of wiping
// the cart, tolerates keys that vanished mid-flight, and resolves slugs to
// WooCommerce product ids first.

let cartSyncChain: Promise<unknown> = Promise.resolve();

function enqueueCartSync<T>(task: () => Promise<T>): Promise<T> {
  const run = cartSyncChain.then(task, task);
  cartSyncChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

const slugIdCache = new Map<string, number>();

async function resolveProductId(rawId: string | number): Promise<number | null> {
  if (typeof rawId === 'number') {
    return Number.isInteger(rawId) && rawId > 0 ? rawId : null;
  }
  const value = String(rawId).trim();
  if (/^\d+$/.test(value)) {
    const numeric = Number(value);
    return Number.isSafeInteger(numeric) && numeric > 0 ? numeric : null;
  }
  if (value === '') return null;
  if (slugIdCache.has(value)) return slugIdCache.get(value) ?? null;

  try {
    const matches = await wcStoreGet<{ id: number }[]>('/products', { slug: value, per_page: 1 });
    const hit = Array.isArray(matches) ? matches[0] : null;
    if (hit && Number.isInteger(Number(hit.id)) && Number(hit.id) > 0) {
      slugIdCache.set(value, Number(hit.id));
      return Number(hit.id);
    }
  } catch {
    // Treat lookup failures the same as "product no longer exists".
  }
  return null;
}

async function resolveDesiredLines(items: CartLineInput[]): Promise<Map<number, number>> {
  const desired = new Map<number, number>();
  for (const item of items) {
    const quantity = Math.max(1, Math.floor(Number(item.quantity) || 1));
    const productId = await resolveProductId(item.id);
    if (productId === null) {
      throw new Error('One of the items in your bag is no longer available. Please remove it and try again.');
    }
    desired.set(productId, (desired.get(productId) ?? 0) + quantity);
  }
  return desired;
}

async function reconcileCart(desired: Map<number, number>, startCart: WcCart): Promise<WcCart> {
  let cart = startCart;

  // 1. Remove lines we do not want (and any duplicate lines for the same product).
  const kept = new Set<number>();
  for (const existing of [...cart.items]) {
    const productId = Number(existing.id);
    if (!desired.has(productId) || kept.has(productId)) {
      try {
        cart = await removeCartItem(existing.key);
      } catch {
        // Key already gone (another request/tab or an expired session): re-read.
        cart = await getCart();
      }
    } else {
      kept.add(productId);
    }
  }

  // 2. Set quantities and add anything missing.
  for (const [productId, quantity] of desired) {
    const existing = cart.items.find((line) => Number(line.id) === productId);
    if (!existing) {
      cart = await addToCart(productId, quantity);
      continue;
    }
    if (existing.quantity === quantity) continue;
    try {
      cart = await updateCartItem(existing.key, quantity);
    } catch {
      cart = await getCart();
      const retry = cart.items.find((line) => Number(line.id) === productId);
      if (!retry) {
        cart = await addToCart(productId, quantity);
      } else if (retry.quantity !== quantity) {
        cart = await updateCartItem(retry.key, quantity);
      }
    }
  }

  return cart;
}

function cartMatches(cart: WcCart, desired: Map<number, number>): boolean {
  if (cart.items.length !== desired.size) return false;
  const seen = new Set<number>();
  for (const line of cart.items) {
    const productId = Number(line.id);
    if (seen.has(productId)) return false;
    seen.add(productId);
    if (desired.get(productId) !== line.quantity) return false;
  }
  return true;
}

/**
 * Rebuild the WooCommerce server-side cart from the local cart so checkout is
 * priced and validated by WooCommerce (stock, prices, coupons, shipping).
 * Safe to call repeatedly and concurrently: calls run one after another and
 * converge on the same server cart.
 */
export async function prepareServerCart(items: CartLineInput[]): Promise<WcCart> {
  const desired = await resolveDesiredLines(items);

  return enqueueCartSync(async () => {
    let cart = await reconcileCart(desired, await getCart());
    // One verification pass in case an item was added/removed elsewhere while
    // this sync was running (e.g. a second tab sharing the same Cart-Token).
    if (!cartMatches(cart, desired)) {
      cart = await reconcileCart(desired, await getCart());
    }
    return cart;
  });
}

export async function createOrder(orderData: {
  billing_address: WcStoreAddress;
  shipping_address?: WcStoreAddress;
  payment_method: string;
}): Promise<WcStoreCheckoutResponse> {
  return wcStorePost<WcStoreCheckoutResponse>('/checkout', orderData);
}

export interface RazorpaySession {
  already_paid?: boolean;
  order_received_url?: string;
  mode?: 'modal' | 'redirect';
  embedded_url?: string;
  embedded_fields?: Record<string, string>;
  checkout?: {
    key: string;
    order_id: string;
    amount: number;
    currency: string;
    name: string;
    description: string;
    prefill?: { name?: string; email?: string; contact?: string };
    notes?: Record<string, string>;
    callback_url: string;
    cancel_url: string;
    wc_order_id: number;
    wc_order_key: string;
  };
}

/** Ask WordPress for the public Razorpay Checkout.js options of a pending order. */
export async function createRazorpaySession(orderId: number, orderKey: string): Promise<RazorpaySession> {
  return navcciPost<RazorpaySession>('/razorpay/session', {
    order_id: orderId,
    order_key: orderKey,
  });
}

/**
 * Fetch an order for the confirmation page. Logged-in customers are authorised
 * by their Bearer token; guests need the order key plus billing email.
 */
export async function fetchStoreOrder(orderId: number, key: string, billingEmail?: string): Promise<WcStoreOrder> {
  return wcStoreGet<WcStoreOrder>(`/order/${orderId}`, {
    key,
    billing_email: billingEmail || undefined,
  });
}

export async function getOrders(params?: {
  page?: number;
  perPage?: number;
  status?: string;
}): Promise<{ orders: WcOrder[]; total: number; totalPages: number }> {
  const orders = await navcciGet<WcOrder[]>('/orders', {
    page: params?.page || 1,
    per_page: params?.perPage || 10,
    status: params?.status || 'any',
  });
  return { orders, total: orders.length, totalPages: 1 };
}
