import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from 'react';
import { products as staticProducts } from '../data/products';
import { fetchProducts } from '../services/products';
import { useToast } from './ToastContext';
import type { ProductDetail } from '../types';

const CACHE_TTL = 30000; // 30 seconds

interface ProductStore {
  products: ProductDetail[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

const ProductContext = createContext<ProductStore>({
  products: staticProducts,
  loading: false,
  error: null,
  refetch: async () => {},
});

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<ProductDetail[]>(staticProducts);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastFetch = useRef<number>(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { addToast } = useToast();
  // Fire the failure dialogue once per outage, not on every 30s refresh.
  const failureNotified = useRef(false);

  const load = useCallback(async (force = false) => {
    if (!force && Date.now() - lastFetch.current < CACHE_TTL) return;
    setLoading(true);
    setError(null);
    try {
      const result = await fetchProducts({ perPage: 50 });
      if (result.products.length > 0) {
        setProducts(result.products);
      } else {
        setProducts(staticProducts);
      }
      lastFetch.current = Date.now();
      failureNotified.current = false;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products');
      setProducts(staticProducts);
      if (!failureNotified.current) {
        failureNotified.current = true;
        addToast("Couldn't reach the store — showing saved fragrances.", 'error');
      }
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  // Initial fetch
  useEffect(() => {
    load(true);
  }, [load]);

  // Auto-refresh every 30s
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      load(true);
    }, CACHE_TTL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [load]);

  // Refetch on route change (visibility change)
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        load(true);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [load]);

  return (
    <ProductContext.Provider value={{ products, loading, error, refetch: () => load(true) }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProductStore() {
  return useContext(ProductContext);
}
