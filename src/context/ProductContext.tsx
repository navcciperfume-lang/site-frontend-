import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from 'react';
import { products as staticProducts } from '../data/products';
import { fetchProducts } from '../services/products';
import { useToast } from './ToastContext';
import type { ProductDetail } from '../types';

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes — refreshes are cheap, but not worth hammering a slow API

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
  // Fire the failure dialogue once per outage, not on every refresh — and only
  // when the live store was previously reachable (static fallback is silent).
  const failureNotified = useRef(false);
  const connectedOnce = useRef(false);
  const inFlight = useRef(false);

  const load = useCallback(async (force = false) => {
    if (inFlight.current) return;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
    if (!force && Date.now() - lastFetch.current < CACHE_TTL) return;
    inFlight.current = true;
    // Only flag `loading` for the very first fetch — background refreshes must
    // not flicker sections that hide while loading (e.g. Categories).
    if (!connectedOnce.current) setLoading(true);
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
      connectedOnce.current = true;
    } catch (err) {
      lastFetch.current = Date.now();
      setError(err instanceof Error ? err.message : 'Failed to load products');
      setProducts(staticProducts);
      if (connectedOnce.current && !failureNotified.current) {
        failureNotified.current = true;
        addToast("Couldn't reach the store — showing saved fragrances.", 'error');
      }
      connectedOnce.current = false;
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  }, [addToast]);

  // Initial fetch
  useEffect(() => {
    load(true);
  }, [load]);

  // Periodic background refresh (only when the cache is actually stale)
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      load(false);
    }, CACHE_TTL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [load]);

  // Refresh when the tab becomes visible again or the connection comes back
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        load(false);
      }
    };
    const handleOnline = () => load(true);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('online', handleOnline);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('online', handleOnline);
    };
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
