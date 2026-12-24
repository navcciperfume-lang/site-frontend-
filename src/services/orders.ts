import { wcStoreGet, wcStorePost, navcciGet } from './api';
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

/**
 * Rebuild the WooCommerce server-side cart from the local cart so checkout is
 * priced and validated by WooCommerce (stock, prices, coupons, shipping).
 */
export async function prepareServerCart(items: { id: number; quantity: number }[]): Promise<WcCart> {
  let cart = await getCart();
  for (const existing of cart.items) {
    cart = await removeCartItem(existing.key);
  }
  for (const item of items) {
    cart = await addToCart(item.id, item.quantity);
  }
  return cart;
}

export async function createOrder(orderData: {
  billing_address: WcStoreAddress;
  shipping_address?: WcStoreAddress;
  payment_method: string;
}): Promise<WcStoreCheckoutResponse> {
  return wcStorePost<WcStoreCheckoutResponse>('/checkout', orderData);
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
