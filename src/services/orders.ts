import { wcStoreGet, wcStorePost, navcciGet } from './api';
import type { WcCart, WcOrder } from '../types/woocommerce';

export async function getCart(): Promise<WcCart> {
  return wcStoreGet<WcCart>('/cart');
}

export async function addToCart(productId: number, quantity?: number): Promise<WcCart> {
  return wcStorePost<WcCart>('/cart/add-item', {
    id: productId,
    quantity: quantity || 1,
  });
}

export async function updateCartItem(key: string, quantity: number): Promise<WcCart> {
  return wcStorePost<WcCart>('/cart/update-item', { key, quantity });
}

export async function removeCartItem(key: string): Promise<WcCart> {
  return wcStorePost<WcCart>(`/cart/remove-item`, { key });
}

export async function clearCart(): Promise<WcCart> {
  return wcStorePost<WcCart>('/cart/clear');
}

export async function createOrder(orderData: {
  billing: {
    first_name: string;
    last_name: string;
    address_1: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
    email: string;
    phone: string;
  };
  shipping?: {
    first_name: string;
    last_name: string;
    address_1: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
  };
  payment_method?: string;
}): Promise<WcOrder> {
  return wcStorePost<WcOrder>('/checkout', orderData);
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
