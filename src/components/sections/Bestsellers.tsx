import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';
import { ProductCard } from '../cards/ProductCard';
import { liftUp, T, viewport } from '../../hooks/useScrollReveal';

export function Bestsellers() {
  const { products } = useProducts();
  const allProducts = products;
  const total = allProducts.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const check = () => setIsTablet(window.innerWidth >= 768 && window.innerWidth <= 1023);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const goTo = useCallback((idx: number) => {
    setActiveIndex(((idx % total) + total) % total);
  }, [total]);

  const handlePrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const handleNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  const updateMobileIdx = useCallback(() => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const cards = el.children;
    if (!cards.length) return;
    const scrollCenter = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i] as HTMLElement;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(scrollCenter - cardCenter);
      if (dist < minDist) { minDist = dist; closest = i; }
    }
    setMobileIdx(closest);
  }, []);

  useEffect(() => {
    const el = mobileScrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateMobileIdx, { passive: true });
    updateMobileIdx();
    return () => el.removeEventListener('scroll', updateMobileIdx);
  }, [updateMobileIdx]);

  const mobileGoTo = useCallback((idx: number) => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const clamped = ((idx % total) + total) % total;
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 24, behavior: 'smooth' });
    }
  }, [total]);

  const handleMobilePrev = useCallback(() => mobileGoTo(mobileIdx - 1), [mobileIdx, mobileGoTo]);
  const handleMobileNext = useCallback(() => mobileGoTo(mobileIdx + 1), [mobileIdx, mobileGoTo]);

  const DURATION = 0.4;
  const EASE = 'cubic-bezier(0.165, 0.840, 0.440, 1.000)';
  const CARD_W_CENTER = isTablet ? 200 : 260;
  const CARD_W_NEAR = isTablet ? 170 : 220;
  const CARD_W_FAR = isTablet ? 140 : 180;
  const GAP = isTablet ? 16 : 24;

  const getCardWidth = (offset: number) => {
    if (offset === 0) return CARD_W_CENTER;
    if (offset === 1) return CARD_W_NEAR;
    return CARD_W_FAR;
  };

  const translateX = (() => {
    let pos = 0;
    for (let i = 0; i < activeIndex; i++) {
      pos += getCardWidth(activeIndex - i) + GAP;
    }
    return -pos;
  })();

  return (
    <section
      id="bestsellers"
      className="w-full bg-[#fafafa] pt-4 pb-16 md:pt-[24px] md:pb-[72px] overflow-visible"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-20">
          <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-8 lg:gap-16">
          {/* Left text */}
          <motion.div
            className="md:w-[240px] lg:w-[340px] flex-shrink-0"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={liftUp}
            transition={T.lift}
          >
            <p style={{ fontFamily: '"Instrument Sans", sans-serif' }} className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#987000] mb-3">
              THE FIRST NAVCCI COLLECTION
            </p>
            <h2 style={{ fontFamily: '"Instrument Serif", serif' }} className="text-[46px] font-normal leading-[1.05] tracking-wide text-[#171713] md:text-[52px]">
              CHAPTER I
            </h2>
            <p className="mt-4 font-sans text-[11px] font-medium uppercase tracking-[0.30em] text-[#655e53]">
              AN EXPLORATION OF
            </p>
            <p style={{ fontFamily: '"Instrument Serif", serif' }} className="mt-4 text-right text-[27px] font-normal italic leading-[1.15] text-[#171713] md:text-[29px]">
              scent, memory, and identity.
            </p>
            <p style={{ fontFamily: '"Instrument Sans", sans-serif', maxWidth: '320px' }} className="mt-6 text-[12px] font-medium uppercase leading-[1.8] tracking-[0.04em] text-[#655e53]">
              This collection explores how fragrance<br />
              becomes memory, and how those memories<br />
              quietly become part of who we are.
            </p>
          </motion.div>

          {/* Right carousel area */}
          <div className="flex-1 min-w-0 relative">
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={handlePrev}
                className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-white/80 backdrop-blur-sm border border-[#e0dcd4] rounded-full cursor-pointer transition-all duration-300 hover:bg-white hover:shadow-md"
                aria-label="Previous"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#171713" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <div className="flex-1 min-w-0" style={{ overflow: 'hidden' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: GAP,
                    transform: `translateX(${translateX}px)`,
                    transition: `transform ${DURATION}s ${EASE}`,
                    willChange: 'transform',
                  }}
                >
                  {allProducts.map((product, idx) => {
                    const offset = Math.abs(idx - activeIndex);
                    const isCenter = idx === activeIndex;
                    const cardW = getCardWidth(offset);

                    return (
                      <div
                        key={product.id}
                        style={{ width: cardW, flex: '0 0 auto' }}
                      >
                        <div
                          className={`glide-card ${isCenter ? 'glide-card--active' : offset === 1 ? 'glide-card--side-near' : 'glide-card--side-far'}`}
                          style={{
                            opacity: 1,
                            transition: `opacity ${DURATION}s ${EASE}`,
                          }}
                        >
                          <ProductCard product={product} />
                        </div>
                      </div>
                    );
                  })}

                </div>
              </div>

              <button
                onClick={handleNext}
                className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-white/80 backdrop-blur-sm border border-[#e0dcd4] rounded-full cursor-pointer transition-all duration-300 hover:bg-white hover:shadow-md"
                aria-label="Next"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#171713" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>

            {total > 3 && (
              <span className="hidden md:block absolute right-0 bottom-4 font-sans text-[12px] font-medium tracking-[0.12em] text-[#655e53]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            )}

            {/* Mobile */}
            <div ref={mobileScrollRef} className="flex md:hidden gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-6 px-6">
              {allProducts.map((product) => (
                <div key={product.id} className="flex-none w-[75vw] max-w-[300px] snap-center">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
            <div className="flex md:hidden items-center justify-center gap-4 py-2">
              <button type="button" onClick={handleMobilePrev} className="bestseller-mobile-arrow" aria-label="Previous note">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#171713" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <span className="bestseller-mobile-count">
                {String(mobileIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <button type="button" onClick={handleMobileNext} className="bestseller-mobile-arrow" aria-label="Next note">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#171713" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Full-width infinite scrolling banner */}
        <div className="mt-8 overflow-hidden whitespace-nowrap mask-marquee">
          <div className="inline-block animate-marquee">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.20em] text-[#655e53]">
              ENJOY 40% DISCOUNT SITEWIDE. ✦ COMPLIMENTARY SAMPLE IN EVERY PERFUME BOTTLE. ✦&nbsp;
            </span>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.20em] text-[#655e53]">
              ENJOY 40% DISCOUNT SITEWIDE. ✦ COMPLIMENTARY SAMPLE IN EVERY PERFUME BOTTLE. ✦&nbsp;
            </span>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.20em] text-[#655e53]">
              ENJOY 40% DISCOUNT SITEWIDE. ✦ COMPLIMENTARY SAMPLE IN EVERY PERFUME BOTTLE. ✦&nbsp;
            </span>
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.20em] text-[#655e53]">
              ENJOY 40% DISCOUNT SITEWIDE. ✦ COMPLIMENTARY SAMPLE IN EVERY PERFUME BOTTLE. ✦&nbsp;
            </span>
          </div>
        </div>

      </div>

      <style>{`
        .glide-card--active .pcard-media {
          aspect-ratio: 250 / 320;
          border-radius: 16px 0 16px 16px;
        }
        .glide-card--active .pcard-media img:first-child {
          width: 190px !important;
          height: auto !important;
          top: 50% !important;
          left: 50% !important;
          transform: translate(-50%, -50%) !important;
        }
        .glide-card--side-near .pcard-media,
        .glide-card--side-far .pcard-media {
          aspect-ratio: 250 / 260;
        }
        .glide-card--side-near .pcard-media {
          filter: blur(0.5px);
        }
        .glide-card--side-far .pcard-media {
          filter: blur(1px);
        }
        .glide-card--side-near .pcard-name {
          filter: blur(0.5px);
        }
        .glide-card--side-far .pcard-name {
          filter: blur(1px);
        }
        .glide-card--side-near .pcard-media img:first-child {
          width: 140px !important;
          height: auto !important;
          top: 50% !important;
          left: 50% !important;
          transform: translate(-50%, -50%) !important;
        }
        .glide-card--side-far .pcard-media img:first-child {
          width: 110px !important;
          height: auto !important;
          top: 50% !important;
          left: 50% !important;
          transform: translate(-50%, -50%) !important;
        }
        .glide-card--side-near .pcard-cta,
        .glide-card--side-near .pcard-bag,
        .glide-card--side-far .pcard-cta,
        .glide-card--side-far .pcard-bag {
          opacity: 0;
          pointer-events: none;
          height: 0;
          overflow: hidden;
          margin: 0;
          padding: 0;
        }
        .glide-card--side-near .pcard-info,
        .glide-card--side-far .pcard-info {
          opacity: 1;
          height: auto;
          overflow: visible;
          margin: 0;
          padding: 4px 8px 0;
          gap: 0;
          text-align: center;
        }
        .glide-card--side-near .pcard-category,
        .glide-card--side-near .pcard-prices-badge,
        .glide-card--side-near .pcard-scent,
        .glide-card--side-far .pcard-category,
        .glide-card--side-far .pcard-prices-badge,
        .glide-card--side-far .pcard-scent {
          display: none;
        }
        .glide-card--active .pcard-info,
        .glide-card--active .pcard-cta {
          opacity: 1;
          pointer-events: auto;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .mask-marquee {
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%);
          mask-image: linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%);
        }
        @media (max-width: 767px) {
          #bestsellers .pcard-row {
            flex-direction: row;
            align-items: baseline;
            justify-content: space-between;
          }
          #bestsellers .pcard-prices-badge {
            flex-shrink: 0;
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .glide-card--active .pcard-media img:first-child {
            width: 160px !important;
            height: auto !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
          }
          .glide-card--side-near .pcard-media img:first-child {
            width: 120px !important;
            height: auto !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
          }
          .glide-card--side-far .pcard-media img:first-child {
            width: 100px !important;
            height: auto !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
          }
        }
        .bestseller-mobile-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: transparent;
          border: none;
          cursor: pointer;
        }
        .bestseller-mobile-count {
          font-family: "Instrument Sans", sans-serif;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.04em;
          color: #655e53;
        }
      `}</style>
    </section>
  );
}
