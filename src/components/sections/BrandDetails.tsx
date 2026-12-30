import { motion, useReducedMotion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { viewport } from '../../hooks/useScrollReveal';
import { API_CONFIG } from '../../config';
import { fetchWithTimeout } from '../../services/http';

interface BrandDetailItem {
  stat: string;
  label: string;
  image: string;
  bgPosition: string;
}

interface BrandDetail extends BrandDetailItem {
  position: 'tl' | 'tr' | 'bl' | 'br';
  iconPos: string;
  borderRadius: string;
  placeContent: string;
  alignItems: string;
  textAlign: string;
}

const POSITIONS = [
  { position: 'tl' as const, iconPos: 'bottom-0 right-0', borderRadius: '16px 16px 0 16px', placeContent: 'flex-start', alignItems: 'flex-start', textAlign: 'left', bgPosition: '0% 0%' },
  { position: 'tr' as const, iconPos: 'bottom-0 left-0', borderRadius: '16px 16px 16px 0', placeContent: 'flex-start', alignItems: 'flex-end', textAlign: 'right', bgPosition: '100% 0%' },
  { position: 'bl' as const, iconPos: 'top-0 right-0', borderRadius: '16px 0 16px 16px', placeContent: 'flex-start flex-end', alignItems: 'flex-start', textAlign: 'left', bgPosition: '0% 100%' },
  { position: 'br' as const, iconPos: 'top-0 left-0', borderRadius: '0 16px 16px 16px', placeContent: 'flex-start flex-end', alignItems: 'flex-end', textAlign: 'right', bgPosition: '100% 100%' },
];

const DEFAULT_DETAILS: BrandDetailItem[] = [
  { stat: '04', label: 'OLFACTORY\nFAMILIES', image: '/images/TOPLEFTLOGOPART-1.webp', bgPosition: '0% 0%' },
  { stat: '30%', label: 'EDP\nCONCENTRATION', image: '/images/TOPRIGHTLOGOPART-1.webp', bgPosition: '100% 0%' },
  { stat: 'Rare', label: 'BATCHES,\nBY DESIGN', image: '/images/BOTTOMLEFTLOGOPART-1.webp', bgPosition: '0% 100%' },
  { stat: 'Gift', label: 'SAMPLE IN\nEVERY ORDER', image: '/images/BOTTOMRIGHTLOGOPART-1.webp', bgPosition: '100% 100%' },
];

const leftPositions = new Set(['tl', 'bl']);

const cardVariants = {
  hidden: (position: string) => ({
    opacity: 0,
    x: leftPositions.has(position) ? -80 : 80,
  }),
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1.1,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export function BrandDetails() {
  const prefersReducedMotion = useReducedMotion();
  const [items, setItems] = useState<BrandDetailItem[]>(DEFAULT_DETAILS);

  useEffect(() => {
    fetchWithTimeout(`${API_CONFIG.baseUrl}/wp-json/navcci/v1/brand-details`)
      .then(r => r.ok ? r.json() : null)
      .then(d => {
        if (d?.length > 0) setItems(d);
      })
      .catch(() => {});
  }, []);

  const details: BrandDetail[] = items.map((item, i) => ({
    ...item,
    ...POSITIONS[i % POSITIONS.length],
  }));

  return (
    <motion.section
      id="brand-details"
      initial={prefersReducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={viewport}
      className="brand-details-section"
      style={{ padding: '24px 16px' }}
    >
      {details.map((detail) => (
        <motion.div
          key={detail.label}
          custom={detail.position}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={prefersReducedMotion ? undefined : cardVariants}
          className="h-[201px] w-full p-4 flex flex-col gap-1.5 relative overflow-hidden"
          style={{
            borderRadius: detail.borderRadius,
            placeContent: detail.placeContent,
            alignItems: detail.alignItems,
            backgroundImage: 'url(/images/lens-flare.jpg)',
            backgroundSize: '200% 200%',
            backgroundPosition: detail.bgPosition,
          }}
        >
          <span className="font-instrument-serif text-[48px] italic leading-none text-nav-sand" style={{ textAlign: detail.textAlign as any, width: '100%' }}>
            {detail.stat}
          </span>
          <span className="font-instrument-sans text-base tracking-[0.07em] leading-none text-nav-sand whitespace-pre-line" style={{ textAlign: detail.textAlign as any, width: '100%' }}>
            {detail.label}
          </span>
          <img
            src={detail.image}
            alt=""
            className={`absolute w-[54px] h-[61px] ${detail.iconPos}`}
            style={{ filter: 'sepia(1) saturate(0.3) brightness(1.1) hue-rotate(-10deg)' }}
          />
        </motion.div>
      ))}

    </motion.section>
  );
}
