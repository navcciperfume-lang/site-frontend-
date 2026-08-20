import { useMemo, useState, useEffect, useLayoutEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/cards/ProductCard';
import { SpottedOnStars } from '../components/sections/SpottedOnStars';
import { Footer } from '../components/layout/Footer';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';
import type { Product } from '../types';

type Filter = 'all' | Product['category'];

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'ALL FRAGRANCES' },
  { id: 'FOR HIM', label: 'FOR HIM' },
  { id: 'FOR HER', label: 'FOR HER' },
  { id: 'UNISEX', label: 'UNISEX' },
];

export function Shop() {
  const products = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialFilter = (searchParams.get('category') as Filter) || 'all';
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const prefersReducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const filtersRef = useRef<HTMLElement>(null);
  const filtersTrackRef = useRef<HTMLDivElement>(null);
  const filtersGroupRef = useRef<HTMLDivElement>(null);

  // Scroll-linked animations (tied to hero height)
  // Disabled on mobile (<810px) — filters are centered via CSS
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 810;

  // SHOP title slides left out of viewport (desktop only)
  const titleX = useTransform(scrollYProgress, [0, 0.6], [0, isMobile || prefersReducedMotion ? 0 : -1500]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [1, isMobile || prefersReducedMotion ? 1 : 0]);

  // Category submenu: measured so it can rest flush-right (border only under
  // it) and slide left into the centered position, growing its border to
  // the full content width, as the user scrolls the hero away.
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
  };

  const visible = useMemo(
    () => (filter === 'all' ? products : products.filter((p) => p.category === filter)),
    [products, filter],
  );

  // Sticky: dynamic top for navbar
  useEffect(() => {
    const el = filtersRef.current;
    if (!el) return;
    const update = () => {
      const nav = document.querySelector('.nav-container') as HTMLElement | null;
      if (nav) el.style.top = nav.offsetHeight + 'px';
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
    };
  }, []);

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="shop-page">
      {/* Hero — SHOP title only, no filters here */}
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

      {/* Sticky category submenu — right-aligned at rest, slides to center
          and its border grows to full width as the hero scrolls away */}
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

      {visible.length > 0 ? (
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
      ) : (
        <p className="shop-empty">Nothing in this category yet.</p>
      )}

      <NewsletterAndInstagram />
      <Footer />
    </div>
  );
}
