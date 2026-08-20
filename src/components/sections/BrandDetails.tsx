import { motion, useReducedMotion } from 'framer-motion';
import { viewport } from '../../hooks/useScrollReveal';

interface BrandDetail {
  stat: string;
  label: string;
  position: 'tl' | 'tr' | 'bl' | 'br';
  iconPos: string;
  logoPart: string;
  borderRadius: string;
  placeContent: string;
  alignItems: string;
  textAlign: string;
}

const details: BrandDetail[] = [
  {
    stat: '04',
    label: 'OLFACTORY\nFAMILIES',
    position: 'tl',
    iconPos: 'bottom-0 right-0',
    logoPart: '/images/TOPLEFTLOGOPART-1.png',
    borderRadius: '16px 16px 0 16px',
    placeContent: 'flex-start',
    alignItems: 'flex-start',
    textAlign: 'left',
  },
  {
    stat: '30%',
    label: 'EDP\nCONCENTRATION',
    position: 'tr',
    iconPos: 'bottom-0 left-0',
    logoPart: '/images/TOPRIGHTLOGOPART-1.png',
    borderRadius: '16px 16px 16px 0',
    placeContent: 'flex-start',
    alignItems: 'flex-end',
    textAlign: 'right',
  },
  {
    stat: 'Rare',
    label: 'BATCHES,\nBY DESIGN',
    position: 'bl',
    iconPos: 'top-0 right-0',
    logoPart: '/images/BOTTOMLEFTLOGOPART-1.png',
    borderRadius: '16px 0 16px 16px',
    placeContent: 'flex-start flex-end',
    alignItems: 'flex-start',
    textAlign: 'left',
  },
  {
    stat: 'Gift',
    label: 'SAMPLE IN\nEVERY ORDER',
    position: 'br',
    iconPos: 'top-0 left-0',
    logoPart: '/images/BOTTOMRIGHTLOGOPART-1.png',
    borderRadius: '0 16px 16px 16px',
    placeContent: 'flex-start flex-end',
    alignItems: 'flex-end',
    textAlign: 'right',
  },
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
          className="bg-nav-dark h-[201px] w-full p-4 flex flex-col gap-1.5 relative overflow-hidden"
          style={{ borderRadius: detail.borderRadius, placeContent: detail.placeContent, alignItems: detail.alignItems }}
        >
          <span className="font-instrument-serif text-[48px] italic leading-none text-nav-sand" style={{ textAlign: detail.textAlign as any, width: '100%' }}>
            {detail.stat}
          </span>
          <span className="font-instrument-sans text-base tracking-[0.07em] leading-none text-nav-sand whitespace-pre-line" style={{ textAlign: detail.textAlign as any, width: '100%' }}>
            {detail.label}
          </span>
          <img
            src={detail.logoPart}
            alt=""
            className={`absolute w-[54px] h-[61px] ${detail.iconPos}`}
            style={{ filter: 'sepia(1) saturate(0.3) brightness(1.1) hue-rotate(-10deg)' }}
          />
        </motion.div>
      ))}

    </motion.section>
  );
}
