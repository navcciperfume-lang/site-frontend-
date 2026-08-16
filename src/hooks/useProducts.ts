import { products } from '../data/products';
import type { Product, ProductDetail } from '../types';

export function useProducts(): ProductDetail[] {
  return products;
}

export function useProductsByCategory(category: Product['category']): ProductDetail[] {
  return products.filter((p) => p.category === category);
}

export function useProduct(slug: string): ProductDetail | undefined {
  return products.find((p) => p.slug === slug);
}
