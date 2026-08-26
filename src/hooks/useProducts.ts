import { useProductStore } from '../context/ProductContext';
import type { Product } from '../types';

export function useProducts() {
  const { products, loading, error, refetch } = useProductStore();
  return { products, loading, error, refetch };
}

export function useProductsByCategory(category: Product['category']) {
  const { products, loading, error, refetch } = useProductStore();
  return {
    products: products.filter((p) => p.category === category),
    loading,
    error,
    refetch,
  };
}

export function useProduct(slug: string) {
  const { products, loading, error } = useProductStore();
  const product = products.find((p) => p.slug === slug || p.id === slug);
  return { product, loading, error };
}
