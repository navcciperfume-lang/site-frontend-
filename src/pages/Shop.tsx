import { useMemo, useState, useEffect, useLayoutEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/cards/ProductCard';
import { Footer } from '../components/layout/Footer';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';
import { SEO } from '../components/ui/SEO';
import type { Product } from '../types';

type Filter = 'all' | Product['category'];

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'ALL FRAGRANCES' },
  { id: 'FOR HIM', label: 'FOR HIM' },
  { id: 'FOR HER', label: 'FOR HER' },
  { id: 'UNISEX', label: 'UNISEX' },
];

export function Shop() {
  const { products, loading, error, refetch } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = (searchParams.get('category') as Filter) || 'all';
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const filtersRef = useRef<HTMLElement>(null);
  const filtersTrackRef = useRef<HTMLDivElement>(null);
  const filtersGroupRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 810;

  const titleX = useTransform(scrollYProgress, [0, 0.6], [0, isMobile || prefersReducedMotion ? 0 : -1500]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [1, isMobile || prefersReducedMotion ? 1 : 0]);

  const [filterMetrics, setFilterMetrics] = useState({ trackWidth: 0, groupWidth: 0 });
  useLayoutEffect(() => {
    const update = () => {
      if (filtersTrackRef.current && filtersGroupRef.current) {
        setFilterMetrics({
          trackWidth: filtersTrackRef.current.offsetWidth,
          groupWidth: filtersGroupRef.current.offsetWidth,
        });
      }
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  const { trackWidth, groupWidth } = filterMetrics;
  const centerShift = trackWidth > groupWidth ? -(trackWidth - groupWidth) / 2 : 0;
  const restBorderScale = trackWidth > 0 ? Math.min(groupWidth / trackWidth, 1) : 1;

  const filtersX = useTransform(scrollYProgress, [0, 0.55], [0, isMobile || prefersReducedMotion ? 0 : centerShift]);
  const filtersBorderScale = useTransform(
    scrollYProgress,
    [0, 0.55],
    [restBorderScale, isMobile || prefersReducedMotion ? restBorderScale : 1],
  );

  useEffect(() => {
    const cat = searchParams.get('category') as Filter | null;
    if (cat && FILTERS.some(f => f.id === cat)) {
      setFilter(cat);
    }
  }, [searchParams]);

  const handleFilterChange = (f: Filter) => {
    setFilter(f);
    if (f === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: f });
    }
    requestAnimationFrame(() => {
      if (filtersRef.current) {
        const filtersTop = filtersRef.current.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: filtersTop, behavior: 'smooth' });
      }
    });
  };

  const visible = useMemo(
    () => (filter === 'all' ? products : products.filter((p) => p.category === filter)),
    [products, filter],
  );

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="shop-page">
      <SEO title="Shop" description="Browse the full NAVCCI fragrance collection. Find your signature scent from our curated range of luxury perfumes." />
      <header className="shop-hero" ref={heroRef}>
        <motion.div
          className="shop-hero-left"
          style={{ x: titleX, opacity: titleOpacity }}
        >
          <button type="button" className="shop-back-btn" onClick={handleBack} aria-label="Go back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter">
              <path d="M19 12H5M12 19L5 12L12 5" />
            </svg>
          </button>
          <h1 className="shop-hero-title">shop</h1>
        </motion.div>
        <div className="shop-hero-divider" />
      </header>

      <nav ref={filtersRef} className="shop-sticky-filters" aria-label="Filter fragrances">
        <div className="shop-sticky-filters-track" ref={filtersTrackRef}>
          <motion.div className="shop-sticky-filters-inner" ref={filtersGroupRef} style={{ x: filtersX }}>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="shop-filter"
                data-active={filter === f.id}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleFilterChange(f.id)}
                aria-pressed={filter === f.id}
              >
                {f.label}
              </button>
            ))}
          </motion.div>
          <motion.div className="shop-sticky-filters-border" style={{ scaleX: filtersBorderScale }} />
        </div>
      </nav>

      <div ref={gridRef}>
        {loading && products.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', gap: 16 }}>
            <div style={{ width: 32, height: 32, border: '2px solid rgba(152,112,0,0.2)', borderTopColor: '#987000', borderRadius: '50%', animation: 'shop-spin 0.8s linear infinite' }} />
            <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, color: '#817767', margin: 0, letterSpacing: '0.04em' }}>Loading fragrances...</p>
            <style>{`@keyframes shop-spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        ) : error && products.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 24px', gap: 16, textAlign: 'center' }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ opacity: 0.4 }}>
              <circle cx="24" cy="24" r="20" stroke="#817767" strokeWidth="1.5" />
              <path d="M24 16v10M24 30v2" stroke="#817767" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#655e53', margin: 0 }}>
              Unable to load fragrances
            </p>
            <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, color: '#817767', margin: 0 }}>
              Please check your connection and try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              style={{
                marginTop: 8,
                padding: '12px 28px',
                backgroundColor: '#1a1a1a',
                color: '#f4f1ea',
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: '0.08em',
                textTransform: 'uppercase' as const,
                border: 'none',
                borderRadius: 64,
                cursor: 'pointer',
              }}
            >
              Try Again
            </button>
          </div>
        ) : visible.length > 0 ? (
          <>
            <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, fontWeight: 500, letterSpacing: '0.08em', color: 'var(--page-text-secondary, #655e53)', textAlign: 'center', padding: '20px 0 0', margin: 0 }}>
              {visible.length} {visible.length === 1 ? 'FRAGRANCE' : 'FRAGRANCES'}
            </p>
            <div className="shop-grid">
            {visible.map((p, i) => (
              <motion.div
                key={p.id}
                initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ height: '100%' }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
            </div>
          </>
        ) : (
          <p className="shop-empty">Nothing in this category yet. Check back soon — we're always working on something new.</p>
        )}
      </div>

      <NewsletterAndInstagram />
      <Footer />
    </div>
  );
}
