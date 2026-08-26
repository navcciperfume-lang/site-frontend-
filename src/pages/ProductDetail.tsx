import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { ProductImageCarousel } from '../components/product/ProductImageCarousel';
import { AccordionFAQ } from '../components/product/AccordionFAQ';
import { ProductDetailsSection } from '../components/product/ProductDetailsSection';
import { YouMayAlsoLike } from '../components/product/YouMayAlsoLike';
import { NotesBreakdown } from '../components/product/NotesBreakdown';
import { BuyBox } from '../components/product/BuyBox';
import { CompactBuyBar } from '../components/product/CompactBuyBar';
import { Footer } from '../components/layout/Footer';
import { NewsletterAndInstagram } from '../components/sections/NewsletterAndInstagram';

export function ProductDetail() {
  const { id } = useParams();
  const { products } = useProducts();
  const product = products.find((p) => p.slug === id || p.id === id) ?? products[0];
  const navigate = useNavigate();

  const imageRef = useRef<HTMLDivElement>(null);
  const heroGridRef = useRef<HTMLDivElement>(null);
  const buyBoxRef = useRef<HTMLDivElement>(null);
  const notesRef = useRef<HTMLDivElement>(null);
  const [navHeight, setNavHeight] = useState(0);
  const [morphProgress, setMorphProgress] = useState(0);
  const [showBar, setShowBar] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 809.98);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* ── Measure navbar height ── */
  useEffect(() => {
    const update = () => {
      const nav = document.querySelector('.nav-container') as HTMLElement | null;
      if (nav) setNavHeight(nav.offsetHeight);
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
    };
  }, []);

  /* ── Morph progress from image geometry ── */
  useEffect(() => {
    const imageEl = imageRef.current;
    if (!imageEl) return;

    const update = () => {
      const nav = document.querySelector('.nav-container') as HTMLElement | null;
      const navH = nav ? nav.offsetHeight : 0;
      const rect = imageEl.getBoundingClientRect();

      // progress 0 = image top at navbar, 1 = image bottom at navbar
      const p = (navH - rect.top) / rect.height;
      setMorphProgress(Math.max(0, Math.min(1, p)));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Show bar: mobile = past hero grid, desktop = NotesBreakdown range ── */
  useEffect(() => {
    const update = () => {
      const nav = document.querySelector('.nav-container') as HTMLElement | null;
      const navH = nav ? nav.offsetHeight : 0;

      if (isMobile) {
        const buyBoxEl = buyBoxRef.current;
        if (!buyBoxEl) return;
        const rect = buyBoxEl.getBoundingClientRect();
        setShowBar(rect.bottom <= navH);
      } else {
        const notesEl = notesRef.current;
        if (!notesEl) return;
        const scentBodyEl = notesEl.querySelector('.scent-body') as HTMLElement | null;
        if (!scentBodyEl) return;
        const notesRect = notesEl.getBoundingClientRect();
        const scentRect = scentBodyEl.getBoundingClientRect();
        const pastStart = notesRect.top <= navH;
        const pastEnd = scentRect.bottom <= navH;
        setShowBar(pastStart && !pastEnd);
      }
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [isMobile]);

  return (
    <div className="min-h-screen w-full bg-nav-bg overflow-clip flex flex-col relative">

      <div className="pd-scope">
        {/* Hero grid — normal document flow, no sticky wrapper */}
        <div ref={heroGridRef} className="product-hero-grid">
          <div ref={imageRef} className="product-hero-media">
            <ProductImageCarousel images={product.images} />
          </div>

          <div className="product-hero-right">
            <div ref={buyBoxRef} className="product-hero-buybox">
              <BuyBox
                id={product.id}
                category={product.category}
                volume={product.volume}
                name={product.name}
                salePrice={product.salePrice}
                originalPrice={product.originalPrice}
                discount={product.discount}
                image={product.image}
                scentFeel={product.scentFeel}
              />
            </div>

            <div className="product-hero-details">
              <ProductDetailsSection
                scentFeel={product.scentFeel}
                description={product.description}
              />
            </div>

            <div className="product-hero-accordion">
              <AccordionFAQ items={product.accordions} />
            </div>
          </div>
        </div>

        {/* Compact buying bar — sticky below navbar when scrolled */}
        <CompactBuyBar
          id={product.id}
          name={product.name}
          salePrice={product.salePrice}
          originalPrice={product.originalPrice}
          image={product.image}
          category={product.category}
          scentFeel={product.scentFeel}
          volume={product.volume}
          discount={product.discount}
          visible={reducedMotion ? true : showBar}
          navHeight={navHeight}
        />

        <div ref={notesRef} className="pd-notes-section">
          <NotesBreakdown
            notes={product.notes}
            notesDescription={product.notesDescription}
            productName={product.name}
            posterImage={product.images[1] ?? product.image}
            navHeight={navHeight}
          />
        </div>
      </div>

      <YouMayAlsoLike products={products.filter((p) => p.id !== product.id).slice(0, 4)} />

      <NewsletterAndInstagram />
      <Footer />
    </div>
  );
}
