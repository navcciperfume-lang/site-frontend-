import { motion, useScroll, useTransform, useMotionValue, useMotionValueEvent } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSiteConfig } from '../../hooks/useSiteConfig';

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
  promoText: 'Enjoy 40% OFF sitewide. Launch week offer.',
};

export function PromoBanner() {
  const config = useSiteConfig();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const maxProgress = useMotionValue(0);
  const [promo, setPromo] = useState<PromoData>(DEFAULT_PROMO);

  useEffect(() => {
    fetch('http://navcci.local/wp-json/navcci/v1/promo')
      .then(r => r.ok ? r.json() : null)
      .then(d => d && setPromo(d))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 809.98);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 120%', 'center 40%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v > maxProgress.get()) {
      maxProgress.set(v);
    }
  });

  const widthProgress = useTransform(maxProgress, [0, 1], [0, 1]);

  return (
    <motion.section
      ref={sectionRef}
      className="promo-banner overflow-clip will-change-transform flex-none flex-col items-center gap-2 w-full relative flex"
      style={{ padding: '0 0 16px', height: '100vh' }}
    >
      <PromoVideo widthProgress={widthProgress} isMobile={isMobile} videoSrc={config.promoVideo} />

      <div className="flex-[1_0_0] h-[292px] w-px" />

      <div className="relative z-[2] flex flex-col items-center justify-end flex-1 gap-6 pb-4 w-full">
        <div className="flex flex-col items-center gap-2 w-full">
          <h3 className="font-instrument-serif text-[36px] md:text-[48px] font-normal leading-none text-center text-nav-sand m-0 w-full">
            {isMobile ? (
              <>
                Perfume should feel like a
                <br />
                <em className="italic">Private Luxury.</em>
              </>
            ) : (
              <>
                {promo.headingLine1}
                <br />
                <em className="italic">{promo.headingLine2}</em>
              </>
            )}
          </h3>
          <span className="font-instrument-sans text-[13px] tracking-[0.14em] leading-[1.5em] text-center text-nav-sand uppercase">
            {promo.subtitleLine1} <br />{promo.subtitleLine2}
          </span>
        </div>

        <div className="flex flex-col items-center gap-2 w-full">
          <Link
            to={promo.ctaUrl}
            className="bg-nav-gold rounded-btn w-[358px] max-w-full h-14 py-3 px-4 flex items-center justify-center gap-1 font-instrument-sans text-[13px] font-medium tracking-[0.03em] text-nav-cream uppercase cursor-pointer border-none no-underline"
          >
            {promo.ctaText}
            <span className="icon-arrow-right w-4 h-4 text-nav-cream" />
          </Link>
          <span className="font-instrument-sans text-[13px] leading-[1.5em] text-center text-nav-gray">
            {promo.promoText}
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 809.98px) {
          .promo-banner {
            height: 100vh !important;
            padding: 0 !important;
            border-radius: 0 !important;
          }
          .promo-banner-video-wrap {
            width: 100% !important;
            left: 0 !important;
            transform: none !important;
            height: 100vh !important;
            border-radius: 0 !important;
          }
          .promo-banner-video {
            border-radius: 0 !important;
          }
        }
      `}</style>
    </motion.section>
  );
}

function PromoVideo({
  widthProgress,
  isMobile,
  videoSrc,
}: {
  widthProgress: ReturnType<typeof useTransform<number, number>>;
  isMobile: boolean;
  videoSrc: string;
}) {
  const width = useTransform(widthProgress, (v) => {
    const minW = 450;
    const maxW = typeof window !== 'undefined' ? window.innerWidth : 1200;
    return minW + (maxW - minW) * v;
  });

  const borderRadius = useTransform(widthProgress, [0, 1], [32, 0]);

  if (isMobile) {
    return (
      <div
        className="promo-banner-video-wrap absolute z-[1] overflow-hidden"
        style={{
          width: '100%',
          left: 0,
          height: '100vh',
          borderRadius: 0,
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          className="promo-banner-video block bg-transparent"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(23,23,19,0) 0%, #171713 100%)',
          }}
        />
      </div>
    );
  }

  return (
    <motion.div
      className="promo-banner-video-wrap absolute z-[1] overflow-hidden"
      style={{
        width,
        left: '50%',
        x: '-50%',
        height: '100vh',
        borderRadius,
      }}
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        className="promo-banner-video block bg-transparent"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, rgba(23,23,19,0) 0%, #171713 100%)',
          borderRadius: 'inherit',
        }}
      />
    </motion.div>
  );
}
