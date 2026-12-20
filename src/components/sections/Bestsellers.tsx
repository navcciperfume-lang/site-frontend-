import { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, animate, useMotionValueEvent } from 'framer-motion';
import { useProducts } from '../../hooks/useProducts';
import { ProductCard } from '../cards/ProductCard';
import { liftUp, T, viewport } from '../../hooks/useScrollReveal';

function clampIdx(idx: number, total: number) {
  return ((idx % total) + total) % total;
}

type CardLayout = { center: number; near: number; far: number; gap: number };

const DESKTOP: CardLayout = { center: 400, near: 450, far: 320, gap: 20 };
const TABLET: CardLayout = { center: 220, near: 170, far: 130, gap: 14 };

const NAV_SPRING = { type: 'spring' as const, stiffness: 260, damping: 30, mass: 0.8 };

export function Bestsellers() {
  const { products } = useProducts();
  const total = products.length;
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const [isTablet, setIsTablet] = useState(false);
  const isAnimating = useRef(false);
  const dragStart = useRef<{ x: number; time: number } | null>(null);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [counter, setCounter] = useState({ current: 1, total });
  const [animCenter, setAnimCenter] = useState(total);
  const [viewportW, setViewportW] = useState(800);
  const [leftButtonFilled, setLeftButtonFilled] = useState(false);

  const layout = isTablet ? TABLET : DESKTOP;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  useEffect(() => {
    const check = () => setIsTablet(window.innerWidth >= 768 && window.innerWidth <= 1023);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const measure = () => setViewportW(el.clientWidth);
    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const extended = useMemo(() => [...products, ...products, ...products], [products]);

  const trackIdx = useRef(total);
  const trackX = useMotionValue(0);
  const springX = useSpring(trackX, NAV_SPRING);

  useEffect(() => {
    trackX.set(centeredX(trackIdx.current));
  }, [viewportW, layout]);

  function calcX(idx: number) {
    let pos = 0;
    for (let i = 0; i < idx; i++) {
      let d = idx - i;
      if (d > total / 2) d -= total;
      if (d < -total / 2) d += total;
      const absDist = Math.abs(d);
      const w = absDist === 0 ? layout.center : absDist === 1 ? layout.near : layout.far;
      pos += w + layout.gap;
    }
    return -pos;
  }

  function centeredX(idx: number) {
    const rawX = calcX(idx);
    return rawX + (viewportW - layout.center - 20);
  }

  useMotionValueEvent(springX, 'change', (latest) => {
    let bestIdx = trackIdx.current;
    let bestDist = Infinity;
    for (let i = trackIdx.current - 3; i <= trackIdx.current + 3; i++) {
      const x = centeredX(i);
      const d = Math.abs(x - latest);
      if (d < bestDist) { bestDist = d; bestIdx = i; }
    }
    const logical = clampIdx(bestIdx, total);
    setCounter({ current: logical + 1, total });
    setAnimCenter(bestIdx);
  });

  const goTo = useCallback((target: number) => {
    if (isAnimating.current) return;
    const newLogical = clampIdx(target, total);
    const currentLogical = clampIdx(trackIdx.current, total);
    let delta = newLogical - currentLogical;
    if (delta > total / 2) delta -= total;
    if (delta < -total / 2) delta += total;
    const virtualTarget = trackIdx.current + delta;
    const x = centeredX(virtualTarget);

    isAnimating.current = true;
    trackIdx.current = virtualTarget;
    animate(trackX, x, NAV_SPRING);

    setTimeout(() => {
      if (trackIdx.current >= total * 2) {
        const resetTo = trackIdx.current - total;
        trackIdx.current = resetTo;
        trackX.set(centeredX(resetTo));
      } else if (trackIdx.current < total) {
        const resetTo = trackIdx.current + total;
        trackIdx.current = resetTo;
        trackX.set(centeredX(resetTo));
      }
      isAnimating.current = false;
    }, 650);
  }, [total, trackX, layout, viewportW]); // eslint-disable-line react-hooks/exhaustive-deps

  const handlePrev = useCallback(() => {
    setLeftButtonFilled(false);
    goTo(trackIdx.current - 1);
  }, [goTo]);
  const handleNext = useCallback(() => {
    setLeftButtonFilled(true);
    goTo(trackIdx.current + 1);
  }, [goTo]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if (isAnimating.current) return;
    const target = e.target as HTMLElement;
    if (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button, a') || target.closest('[role="button"]')) return;
    dragStart.current = { x: e.clientX, time: Date.now() };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  }, []);

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    if (!dragStart.current) return;
    const dx = e.clientX - dragStart.current.x;
    const dt = Date.now() - dragStart.current.time;
    const velocity = Math.abs(dx) / Math.max(dt, 1);
    dragStart.current = null;
    if (Math.abs(dx) > 50 || velocity > 0.4) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  }, [handleNext, handlePrev]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragStart.current || isAnimating.current) return;
    const dx = e.clientX - dragStart.current.x;
    const baseX = centeredX(trackIdx.current);
    trackX.set(baseX + dx * 0.6);
  }, [trackX]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    trackX.set(centeredX(trackIdx.current));
  }, [viewportW]); // eslint-disable-line react-hooks/exhaustive-deps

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

  useEffect(() => {
    if (mobileIdx === 0) setLeftButtonFilled(false);
  }, [mobileIdx, setLeftButtonFilled]);

  useEffect(() => {
    if (counter.current === 1) setLeftButtonFilled(false);
  }, [counter.current, setLeftButtonFilled]);

  const mobileGoTo = useCallback((idx: number) => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const clamped = ((idx % total) + total) % total;
    const card = el.children[clamped] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 24, behavior: 'smooth' });
    }
  }, [total]);

  const handleMobilePrev = useCallback(() => {
    setLeftButtonFilled(false);
    mobileGoTo(mobileIdx - 1);
  }, [mobileIdx, mobileGoTo, setLeftButtonFilled]);
  const handleMobileNext = useCallback(() => {
    setLeftButtonFilled(true);
    mobileGoTo(mobileIdx + 1);
  }, [mobileIdx, mobileGoTo, setLeftButtonFilled]);

  return (
    <section
      ref={sectionRef}
      id="bestsellers"
      className="w-full bg-[#fafafa] pt-4 pb-16 md:pt-[24px] md:pb-[72px] overflow-visible"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 md:px-10 lg:px-20">
        <div className="flex flex-col gap-10 md:gap-8">
          <motion.div
            className="w-full relative z-20"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={liftUp}
            transition={T.lift}
          >
            <div className="hidden md:flex items-center gap-4 mb-3">
              <p style={{ fontFamily: '"Instrument Sans", sans-serif' }} className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#987000] whitespace-nowrap">
                THE FIRST NAVCCI COLLECTION
              </p>
              <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, #987000, transparent)' }} />
            </div>
            <p style={{ fontFamily: '"Instrument Sans", sans-serif' }} className="md:hidden text-[10px] font-medium uppercase tracking-[0.25em] text-[#987000] mb-3">
              THE FIRST NAVCCI COLLECTION
            </p>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-16">
              <div>
                <h2 style={{ fontFamily: '"Instrument Serif", serif' }} className="text-[46px] font-normal leading-[1.05] tracking-wide text-[#1a1a1a] md:text-[52px]">
                  THE COLLECTION
                </h2>
                <div className="mt-4">
                  <p style={{ fontFamily: '"Instrument Sans", sans-serif' }} className="text-[12px] font-medium uppercase tracking-[0.25em] text-[#655e53]">
                    An exploration of
                  </p>
                  <p style={{ fontFamily: '"Instrument Serif", serif' }} className="mt-2 text-[27px] font-normal italic leading-[1.15] text-[#1a1a1a] text-right md:text-[29px] md:text-right">
                    scent, memory, and identity.
                  </p>
                </div>
                <p style={{ fontFamily: '"Instrument Sans", sans-serif' }} className="hidden md:block mt-8 text-[12px] font-medium uppercase leading-[1.8] tracking-[0.04em] text-[#655e53] md:max-w-[500px]">
                  Six fragrances, each built around a distinct mood. Find the one that matches yours.
                </p>
              </div>

              <p style={{ fontFamily: '"Instrument Sans", sans-serif' }} className="md:text-right text-[12px] font-medium uppercase leading-[1.8] tracking-[0.04em] text-[#655e53] md:max-w-[320px] md:flex-shrink-0 md:hidden">
                Six fragrances, each built around<br />
                a distinct mood. Find the one<br />
                that matches yours.
              </p>

              </div>
          </motion.div>

          {/* Desktop carousel */}
          <div className="hidden md:block w-full relative lg:-mt-28 z-30">
            <div className="w-full relative">
              <div
                ref={viewportRef}
                className="w-full"
                style={{ cursor: 'grab', overflow: 'clip' }}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerMove={onPointerMove}
                onPointerCancel={() => { dragStart.current = null; }}
              >
                <motion.div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: layout.gap,
                    x: springX,
                  }}
                >
                  {extended.map((product, idx) => {
                    const rawDist = idx - animCenter;
                    let d = rawDist;
                    if (d > total / 2) d -= total;
                    if (d < -total / 2) d += total;
                    const absDist = Math.abs(d);

                    const cardW = absDist === 0 ? layout.center : absDist === 1 ? layout.near : layout.far;

                    let cardClass = 'glide-card';
                    if (absDist === 0) cardClass += ' glide-card--active';
                    else if (absDist === 1) cardClass += ' glide-card--side-near';
                    else cardClass += ' glide-card--side-far';

                    return (
                      <div
                        key={`${product.id}-${idx}`}
                        className={cardClass}
                        style={{ width: cardW, flexShrink: 0, cursor: 'pointer' }}
                        onClick={(e) => {
                          if (absDist > 0 && !isAnimating.current) {
                            e.preventDefault();
                            e.stopPropagation();
                            goTo(idx);
                          }
                        }}
                      >
                        <ProductCard product={product} disableHoverImageSwap />
                      </div>
                    );
                  })}
                </motion.div>
              </div>

              {/* Desktop controllers — above focus card, right-aligned */}
              <div className="hidden md:flex absolute right-4 items-center gap-2 z-30 pointer-events-auto" style={{ bottom: 'calc(100% + 8px)' }}>
                <span className="bestseller-mobile-count">
                  {String(counter.current).padStart(2, '0')} / {String(counter.total).padStart(2, '0')}
                </span>
                <button type="button" onClick={handlePrev} className="bestseller-mobile-arrow" aria-label="Previous">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button type="button" onClick={handleNext} className="bestseller-mobile-arrow" aria-label="Next">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile */}
          <div className="md:hidden relative">
            <div className="flex absolute -right-4 items-center gap-2 z-30" style={{ bottom: 'calc(100% + 8px)' }}>
              <button type="button" onClick={handleMobilePrev} className="bestseller-mobile-arrow" aria-label="Previous note">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button type="button" onClick={handleMobileNext} className="bestseller-mobile-arrow" aria-label="Next note">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
            <div ref={mobileScrollRef} className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-6 px-6">
              {products.map((product) => (
                <div key={product.id} className="flex-none w-[75vw] max-w-[300px] snap-center">
                  <ProductCard product={product} disableHoverImageSwap />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-hidden whitespace-nowrap mask-marquee">
          <div className="inline-block animate-marquee">
            <span className="font-sans text-[13px] font-medium uppercase tracking-[0.20em] text-[#655e53]">
              40% OFF SITEWIDE &#10022; FREE SHIPPING &#10022; COMPLIMENTARY SAMPLE IN EVERY ORDER &#10022;&nbsp;
            </span>
            <span className="font-sans text-[13px] font-medium uppercase tracking-[0.20em] text-[#655e53]">
              40% OFF SITEWIDE &#10022; FREE SHIPPING &#10022; COMPLIMENTARY SAMPLE IN EVERY ORDER &#10022;&nbsp;
            </span>
            <span className="font-sans text-[13px] font-medium uppercase tracking-[0.20em] text-[#655e53]">
              40% OFF SITEWIDE &#10022; FREE SHIPPING &#10022; COMPLIMENTARY SAMPLE IN EVERY ORDER &#10022;&nbsp;
            </span>
            <span className="font-sans text-[13px] font-medium uppercase tracking-[0.20em] text-[#655e53]">
              40% OFF SITEWIDE &#10022; FREE SHIPPING &#10022; COMPLIMENTARY SAMPLE IN EVERY ORDER &#10022;&nbsp;
            </span>
          </div>
        </div>
      </div>

      <style>{`
        .glide-card {
          transition: opacity 0.55s cubic-bezier(0.25, 0.1, 0.25, 1);
        }
        .glide-card--active {
          opacity: 1;
          z-index: 3;
        }
        .glide-card--side-near {
          opacity: 0.85;
          z-index: 2;
        }
        .glide-card--side-far {
          opacity: 0.65;
          z-index: 1;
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
        .glide-card--side-near .pcard,
        .glide-card--side-far .pcard,
        .glide-card--active .pcard {
          height: auto;
        }
        .glide-card--active .pcard-media {
          aspect-ratio: 400 / 336;
          height: auto;
        }
        .glide-card--side-near .pcard-media {
          aspect-ratio: 450 / 246;
          height: auto;
        }
        .glide-card--side-far .pcard-media {
          aspect-ratio: 320 / 190;
          height: auto;
        }
        .glide-card .pcard-media {
          /* Wide side-card boxes letterbox the portrait image; fill the bars
             with the product image's own backdrop tone so it reads as one. */
          background-color: #f0e6e4;
        }
        .glide-card .pcard-media img {
          object-fit: contain;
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
        .glide-card--active .pcard-cta,
        .glide-card--active .pcard-bag {
          opacity: 1;
          pointer-events: auto;
        }
        .glide-card--side-near,
        .glide-card--side-far {
          pointer-events: auto;
        }
        .glide-card--side-near a,
        .glide-card--side-far a {
          pointer-events: none;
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
        .bestseller-mobile-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background: transparent;
          border: 1px solid #e0dcd4;
          cursor: pointer;
          border-radius: 6px;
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
