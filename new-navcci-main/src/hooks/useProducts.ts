import { products } from '../data/products';
import type { Product } from '../types';

export function useProducts(): Product[] {
  return products;
}

export function useProductsByCategory(category: Product['category']): Product[] {
  return products.filter((p) => p.category === category);
}

export function useProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
