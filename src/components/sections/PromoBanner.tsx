import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { API_CONFIG } from '../../config';
import { PROMO_VIDEO_REEL } from '../../data/productVideos';

interface PromoData {
  headingLine1: string;
  headingLine2: string;
  subtitleLine1: string;
  subtitleLine2: string;
  ctaText: string;
  ctaUrl: string;
  promoText: string;
}

const DEFAULT_PROMO: PromoData = {
  headingLine1: 'Perfume should feel like',
  headingLine2: 'a Private Luxury.',
  subtitleLine1: 'The last thing you put on.',
  subtitleLine2: 'The first thing they notice.',
  ctaText: 'CHECK FRAGRANCES',
  ctaUrl: '/shop',
  promoText: 'Enjoy 40% OFF sitewide. Complimentary sample in every order.',
};

export function PromoBanner() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [promo, setPromo] = useState<PromoData>(DEFAULT_PROMO);
  const [videoIndex, setVideoIndex] = useState(0);

  useEffect(() => {
    fetch(`${API_CONFIG.baseUrl}/wp-json/navcci/v1/promo`)
      .then(r => r.ok ? r.json() : null)
      .then(d => d && setPromo(d))
      .catch(() => {});
  }, []);

  // Six three-second cuts create an 18-second bottle reel without shipping a
  // second, oversized combined video file.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVideoIndex((current) => (current + 1) % PROMO_VIDEO_REEL.length);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [videoIndex]);

  useEffect(() => {
    videoRef.current?.play().catch(() => {});
  }, [videoIndex]);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 809.98);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  /* Track scroll through the tall section */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  /* Smooth spring for tight scroll sync — no lag */
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 30,
    mass: 0.5,
  });

  /* Desktop: scale 0.55 → 1.0, Mobile: scale 0.7 → 1.0 */
  const minScale = isMobile ? 0.7 : 0.55;
  const scale = useTransform(smoothProgress, [0, 1], [minScale, 1]);

  /* Border radius: 32 → 0 */
  const borderRadius = useTransform(smoothProgress, [0, 1], [32, 0]);

  /* Text: fades in during first 20%, then stays fully visible */
  const textOpacity = useTransform(smoothProgress, [0, 0.2], [0, 1]);
  const textY = useTransform(smoothProgress, [0, 0.2], [20, 0]);

  /* Section height: desktop 200vh, mobile 180vh — reduced to avoid user drop-off */
  const sectionHeight = isMobile ? '180vh' : '200vh';

  return (
    <section
      ref={sectionRef}
      id="promo-video"
      className="relative w-full"
      style={{ height: sectionHeight }}
    >
      {/* Pinned stage */}
      <div
        className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden"
        style={{ zIndex: 1, height: '100dvh' }}
      >
        {/* Animated composition — video + text together */}
        <motion.div
          className="relative w-full h-full overflow-hidden flex items-center justify-center"
          style={{
            scale,
            borderRadius,
            transformOrigin: 'center center',
            willChange: 'transform',
          }}
        >
          {/* Video */}
          <video
            ref={videoRef}
            autoPlay muted loop playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            className="block bg-[#1a1a1a]"
            key={PROMO_VIDEO_REEL[videoIndex]}
          >
            <source src={PROMO_VIDEO_REEL[videoIndex]} type="video/mp4" />
          </video>

          {/* Dark gradient overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(180deg, rgba(23,23,19,0) 0%, rgba(23,23,19,0.7) 100%)' }}
          />

          {/* Text overlay — inside the video composition */}
          <motion.div
            className="absolute inset-0 z-[2] flex flex-col items-center justify-end pointer-events-none"
            style={{ opacity: textOpacity, y: textY }}
          >
            <div
              className="flex flex-col items-center gap-5 w-full px-4 pb-12 md:pb-16 md:px-8"
              style={{ pointerEvents: 'auto' }}
            >
              <h3 className="font-instrument-serif text-[34px] md:text-[52px] font-normal leading-[1.02] text-center text-[#fafafa] m-0">
                {promo.headingLine1}<br />
                <em className="italic">{promo.headingLine2}</em>
              </h3>
              <span className="font-instrument-sans text-[12px] md:text-[13px] tracking-[0.12em] md:tracking-[0.14em] leading-[1.5em] text-center text-[#c4bfb6] uppercase">
                {promo.subtitleLine1}<br />{promo.subtitleLine2}
              </span>
              <Link
                to={promo.ctaUrl}
                className="bg-[#987000] rounded-[64px] w-[320px] md:w-[358px] max-w-full h-12 md:h-14 flex items-center justify-center gap-1 font-instrument-sans text-[12px] md:text-[13px] font-medium tracking-[0.03em] text-[#fafafa] uppercase border-none no-underline"
              >
                {promo.ctaText}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#fafafa" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter" />
                </svg>
              </Link>
              <span className="font-instrument-sans text-[12px] md:text-[13px] leading-[1.5em] text-center text-[#a09a90]">
                {promo.promoText}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
