import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useSiteConfig } from '../../hooks/useSiteConfig';

export function PromoBanner() {
  const config = useSiteConfig();

  return (
    <motion.section
      initial={{ opacity: 0.001 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, type: 'spring', bounce: 0.2 }}
      className="h-min overflow-clip will-change-transform rounded-banner flex-none flex-col items-center gap-2 w-full relative flex"
      style={{ padding: '0 128px 16px' }}
    >
      {/* Video background */}
      <div className="absolute z-[1] rounded-banner overflow-hidden" style={{ inset: '0 128px' }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full rounded-banner block object-cover bg-transparent"
        >
          <source src={config.promoVideo} type="video/mp4" />
        </video>
      </div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 z-[1] rounded-banner"
        style={{ background: 'linear-gradient(180deg, rgba(23,23,19,0) 0%, #171713 100%)' }}
      />

      {/* Spacer */}
      <div className="flex-[1_0_0] h-[292px] w-px" />

      {/* Content at bottom */}
      <div className="relative z-[2] flex flex-col items-center justify-end flex-1 gap-2 pb-4 w-full">
        <div className="flex flex-col items-center gap-8 w-min">
          {/* Subtitle */}
          <span className="font-instrument-sans text-[13px] tracking-[0.14em] leading-[1.5em] text-center text-nav-sand uppercase">
            The last thing you put on. <br />The first thing they notice.
          </span>

          {/* Heading */}
          <h3 className="font-instrument-serif text-[48px] font-normal leading-none text-center text-nav-sand m-0">
            Perfume should feel like a
            <br />
            <em className="italic">Private Luxury.</em>
          </h3>
        </div>

        <div className="flex flex-col items-center gap-8 w-full">
          {/* CTA button */}
          <Link
            to="/shop"
            className="bg-nav-gold rounded-btn w-[358px] max-w-full h-14 py-3 px-4 flex items-center justify-center gap-1 font-instrument-sans text-[13px] font-medium tracking-[0.03em] text-nav-cream uppercase cursor-pointer border-none no-underline"
          >
            CHECK FRAGRANCES
            <span className="icon-arrow-right w-4 h-4 text-nav-cream" />
          </Link>

          {/* Subtext */}
          <span className="font-instrument-sans text-[13px] leading-[1.5em] text-center text-nav-gray">
            Enjoy 40% OFF sitewide. Launch week offer.
          </span>
        </div>
      </div>
    </motion.section>
  );
}
