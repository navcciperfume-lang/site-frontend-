import { useParams, useNavigate, Link } from 'react-router-dom';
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
import { SEO } from '../components/ui/SEO';
import { useAdaptiveProductColor } from '../hooks/useAdaptiveProductColor';
import { PRODUCT_VIDEOS } from '../data/productVideos';

const PRODUCT_ATMOSPHERE_COLORS: Record<string, string> = {
  'cozy-fox': 'rgba(67, 103, 45, 0.5)',
  'musky-forest': 'rgba(28, 68, 116, 0.5)',
};

export function ProductDetail() {
  const { id } = useParams();
  const { products, loading } = useProducts();
  const product = products.find((p) => p.slug === id || p.id === id);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && products.length > 0 && !product) {
      navigate('/shop', { replace: true });
    }
  }, [product, products.length, loading, navigate]);

  // Adaptive atmosphere color derived from the primary product image
  const primaryImage = product?.images?.[0] ?? product?.image;
  const { atmosphereColor: extractedAtmosphereColor, isReady: atmosphereReady } = useAdaptiveProductColor(primaryImage);
  const atmosphereColor = product?.slug ? PRODUCT_ATMOSPHERE_COLORS[product.slug] ?? extractedAtmosphereColor : extractedAtmosphereColor;

  const imageRef = useRef<HTMLDivElement>(null);
  const heroGridRef = useRef<HTMLDivElement>(null);
  const buyBoxRef = useRef<HTMLDivElement>(null);
  const notesRef = useRef<HTMLDivElement>(null);
  const atmoRef = useRef<HTMLDivElement>(null);
  const [navHeight, setNavHeight] = useState(0);
  const [morphProgress, setMorphProgress] = useState(0);
  const [showBar, setShowBar] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [atmoHeight, setAtmoHeight] = useState<number | null>(null);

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

  /* ── Stretch atmosphere gradient down to the bottom of the last
     product image (media column) so the background color reaches it. ── */
  useEffect(() => {
    if (!product) return;
    const atmo = atmoRef.current;
    const media = imageRef.current;
    if (!atmo || !media) return;
    const update = () => {
      const top = atmo.getBoundingClientRect().top;
      const bottom = media.getBoundingClientRect().bottom;
      setAtmoHeight(Math.max(0, Math.round(bottom - top)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(media);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [product?.id]);

  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Override body background so the atmosphere gradient blends seamlessly
     without the default #fafafa showing through on mobile. */
  useEffect(() => {
    const prev = document.body.style.backgroundColor;
    document.body.style.backgroundColor = 'transparent';
    return () => { document.body.style.backgroundColor = prev; };
  }, []);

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

  if (loading && products.length === 0) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, backgroundColor: '#f4f1ea' }}>
        <div style={{ width: 32, height: 32, border: '2px solid rgba(152,112,0,0.2)', borderTopColor: '#987000', borderRadius: '50%', animation: 'pd-spin 0.8s linear infinite' }} />
        <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, color: '#817767', margin: 0, letterSpacing: '0.04em' }}>Loading product...</p>
        <style>{`@keyframes pd-spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, backgroundColor: '#f4f1ea', padding: 24, textAlign: 'center' }}>
        <h1 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 48, fontWeight: 400, color: '#1a1a1a', margin: 0 }}>404</h1>
        <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, color: '#655e53', margin: 0 }}>This product doesn't exist or has been removed.</p>
        <Link
          to="/shop"
          style={{
            marginTop: 8,
            display: 'inline-block',
            padding: '12px 28px',
            backgroundColor: '#1a1a1a',
            color: '#f4f1ea',
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            textDecoration: 'none',
          }}
        >
          Browse Fragrances
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full overflow-clip flex flex-col relative" style={{ backgroundColor: 'transparent' }}>
      <SEO
        title={product.name}
        description={product.description || `${product.name} — ${product.scentFeel || 'luxury fragrance'} by NAVCCI`}
        image={product.image}
        type="product"
      />
      {/* Structured Data: Product */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            description: product.description,
            image: product.image,
            brand: { '@type': 'Brand', name: 'NAVCCI' },
            offers: {
              '@type': 'Offer',
              price: product.salePrice,
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: typeof window !== 'undefined' ? window.location.href : '',
            },
            category: product.category,
          }),
        }}
      />
      {/* ── Adaptive atmosphere layer ── */}
      {/* Sits behind the entire page hero. Color is extracted from the product
          image, heavily softened, and fades in after image analysis completes.
          The product photography itself is never tinted — this is purely the
          background environment reacting to the product's character. */}
      <div
        ref={atmoRef}
        className="pd-atmosphere"
        style={{
          opacity: atmosphereReady && atmosphereColor ? 1 : 0,
          height: atmoHeight ? `${atmoHeight}px` : undefined,
          '--pd-atmo-color': atmosphereColor ?? 'transparent',
        } as React.CSSProperties}
        aria-hidden="true"
      />

      <div
        className="pd-scope"
        style={{ '--pd-nav-h': `${navHeight}px` } as React.CSSProperties}
      >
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
                showShopNow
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
            videoSrc={PRODUCT_VIDEOS[product.slug] ?? PRODUCT_VIDEOS['just-be-you']}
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
