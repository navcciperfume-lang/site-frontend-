import { useMemo, useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/cards/ProductCard';
import { SpottedOnStars } from '../components/sections/SpottedOnStars';
import { EmailSignup } from '../components/sections/EmailSignup';
import { Footer } from '../components/layout/Footer';
import type { Product } from '../types';

type Filter = 'all' | Product['category'];

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'all fragrances' },
  { id: 'FOR HIM', label: 'for him' },
  { id: 'FOR HER', label: 'for her' },
  { id: 'UNISEX', label: 'unisex' },
];

export function Shop() {
  const products = useProducts();
  const [filter, setFilter] = useState<Filter>('all');

  const visible = useMemo(
    () => (filter === 'all' ? products : products.filter((p) => p.category === filter)),
    [products, filter],
  );

  return (
    <div className="shop-page">
      <header className="shop-head">
        <h1 className="shop-title">Shop All</h1>

        <nav className="shop-filters" aria-label="Filter fragrances">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className="shop-filter"
              data-active={filter === f.id}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
            >
              {f.label}
            </button>
          ))}
        </nav>
      </header>

      {visible.length > 0 ? (
        <div className="shop-grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="shop-empty">Nothing in this category yet.</p>
      )}

      <SpottedOnStars />
      <EmailSignup />
      <Footer />
    </div>
  );
}
