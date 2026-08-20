import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';

const LeftArrow = () => (
  <svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 32, height: 32 }}>
    <path d="M 6 12 L 0 6 L 6 0" fill="transparent" height="12px" strokeLinecap="butt" strokeLinejoin="miter" strokeWidth="2.5" stroke="#171713" transform="translate(9 6)" width="6px" />
  </svg>
);

const RightArrow = () => (
  <svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 32, height: 32 }}>
    <path d="M 0 12 L 6 6 L 0 0" fill="transparent" height="12px" strokeLinecap="butt" strokeLinejoin="miter" strokeWidth="2.5" stroke="#171713" transform="translate(9 6)" width="6px" />
  </svg>
);

const SLIDES = [
  { image: '/images/cozy-fox-lifestyle.png', heading: 'Private Luxury', sub: 'Fragrances crafted for the discerning few' },
  { image: '/images/love-drop.png', heading: 'Rare by Nature', sub: 'Sourced from the world\'s finest ingredients' },
  { image: '/images/musky-forest.png', heading: 'Your Signature', sub: 'Discover the scent that defines you' },
  { image: '/images/xoom-lady.png', heading: 'Timeless Elegance', sub: 'Where art meets olfactory mastery' },
];

const DURATION = 0.7;
const EASE = [0.4, 0, 0.2, 1] as const;

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState<{ index: number; direction: 1 | -1 } | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const totalSlides = SLIDES.length;
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  /* ── Scroll parallax ── */
  const { scrollY } = useScroll();
  const rawImageY = useTransform(scrollY, [0, 600], [0, 80]);
  const rawTextY = useTransform(scrollY, [0, 600], [0, -30]);
  const rawOverlayOpacity = useTransform(scrollY, [0, 400], [1, 0.6]);
  const imageY = useSpring(rawImageY, { stiffness: 200, damping: 30, mass: 0.5 });
  const textY = useSpring(rawTextY, { stiffness: 200, damping: 30, mass: 0.5 });

  const goTo = useCallback((index: number) => {
    if (isAnimating || index === current) return;
    const dir = index > current || (current === totalSlides - 1 && index === 0) ? 1 : -1;
    setPrev({ index: current, direction: dir });
    setCurrent(index);
    setIsAnimating(true);
    setTimeout(() => {
      setPrev(null);
      setIsAnimating(false);
    }, DURATION * 1000 + 50);
  }, [current, isAnimating, totalSlides]);

  const next = useCallback(() => {
    goTo((current + 1) % totalSlides);
  }, [current, totalSlides, goTo]);

  const handlePrev = useCallback(() => {
    goTo((current - 1 + totalSlides) % totalSlides);
  }, [current, totalSlides, goTo]);

  useEffect(() => {
    timerRef.current = setTimeout(next, 5000);
    return () => clearTimeout(timerRef.current);
  }, [current, next]);

  return (
    <div style={{ width: '100%', height: '90vh', position: 'relative' }}>
      <div
        style={{
          backgroundColor: '#171713',
          height: '100%',
          width: '100%',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Progress dots */}
        <div style={{ display: 'flex', flexFlow: 'row', alignItems: 'center', gap: 2, position: 'absolute', bottom: 32, right: 32, zIndex: 10 }}>
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              style={{
                height: 4,
                width: i === current ? 48 : 8,
                backgroundColor: 'rgb(255, 255, 255)',
                borderRadius: 2,
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'width 0.3s ease',
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* ═══ SLIDE VIEWPORT ═══ */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>

          {/* ── OUTGOING SLIDE ── Slides out horizontally, fully visible while being pushed */}
          <AnimatePresence>
            {prev && (
              <motion.div
                key={'out-' + prev.index}
                initial={{ x: '0%' }}
                animate={{ x: prev.direction === 1 ? '-100%' : '100%' }}
                exit={{ x: prev.direction === 1 ? '-100%' : '100%' }}
                transition={{ duration: DURATION, ease: EASE }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  willChange: 'transform',
                  y: imageY,
                }}
              >
                <img
                  src={SLIDES[prev.index].image}
                  alt=""
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    pointerEvents: 'none',
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── INCOMING SLIDE ── Slides in from the side, pushes the viewport */}
          <motion.div
            key={'in-' + current}
            initial={prev ? { x: prev.direction === 1 ? '100%' : '-100%' } : { x: '0%' }}
            animate={{ x: '0%' }}
            transition={{ duration: DURATION, ease: EASE }}
            style={{
              position: 'absolute',
              inset: 0,
              willChange: 'transform',
              y: imageY,
            }}
          >
            <img
              src={SLIDES[current].image}
              alt=""
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                pointerEvents: 'none',
              }}
            />
          </motion.div>

          {/* Dark gradient overlay */}
          <motion.div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)',
              pointerEvents: 'none',
              zIndex: 5,
              opacity: rawOverlayOpacity,
            }}
          />
        </div>

        {/* ═══ TEXT LAYER ═══ Sits above the image viewport — never moves with slides */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            style={{
              position: 'absolute',
              bottom: 80,
              left: 32,
              zIndex: 6,
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              y: textY,
            }}
          >
            <h2
              style={{
                fontFamily: '"Instrument Serif", serif',
                fontSize: 'clamp(28px, 4vw, 48px)',
                fontWeight: 400,
                lineHeight: '1em',
                color: '#f4f1ea',
                margin: 0,
                textShadow: '0 2px 16px rgba(0,0,0,0.5)',
              }}
            >
              {SLIDES[current].heading}
            </h2>
            <p
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                fontWeight: 400,
                letterSpacing: '0.1em',
                lineHeight: '1.2em',
                color: 'rgba(244,241,234,0.85)',
                margin: 0,
                textTransform: 'uppercase',
                textShadow: '0 1px 8px rgba(0,0,0,0.4)',
              }}
            >
              {SLIDES[current].sub}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Left arrow */}
        <div
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'absolute', top: '50%', left: 16, transform: 'translateY(-50%)', cursor: 'pointer', zIndex: 10, overflow: 'visible' }}
          onClick={handlePrev}
          role="button"
          tabIndex={0}
          aria-label="Previous slide"
        >
          <LeftArrow />
        </div>

        {/* Right arrow */}
        <div
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'absolute', top: '50%', right: 16, transform: 'translateY(-50%)', cursor: 'pointer', zIndex: 10, overflow: 'visible' }}
          onClick={next}
          role="button"
          tabIndex={0}
          aria-label="Next slide"
        >
          <RightArrow />
        </div>
      </div>
    </div>
  );
}
