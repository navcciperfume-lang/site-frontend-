import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';
import { liftUp, liftUpSubtle, T, viewport } from '../../hooks/useScrollReveal';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { PRODUCT_VIDEOS, type ProductVideo } from '../../data/productVideos';
import { SmartVideo } from '../ui/SmartVideo';

const spottedProducts = [
  { id: 'love-drop', name: 'LOVE DROP', category: 'FOR HER', salePrice: 120, originalPrice: 200, image: '/images/love-drop-orange.webp' },
  { id: 'teen-hug', name: 'TEEN HUG', category: 'FOR HIM', salePrice: 120, originalPrice: 200, image: '/images/teen-hug-product.webp' },
  { id: 'musky-forest', name: 'MUSKY FOREST', category: 'FOR HIM', salePrice: 120, originalPrice: 200, image: '/images/musky-forest-luxury.webp' },
  { id: 'xoom-lady', name: 'XOOM LADY', category: 'FOR HER', salePrice: 120, originalPrice: 200, image: '/images/xoom-lady-dusty-rose.webp' },
];

function TrendingVideo({ media, name }: { media: ProductVideo; name: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlayback = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="spotted-video-area">
      <SmartVideo
        ref={videoRef}
        src={media.small}
        poster={media.poster}
        preload="none"
        rootMargin="160px"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
      <button
        type="button"
        className="spotted-video-toggle"
        onClick={togglePlayback}
        aria-label={`${isPlaying ? 'Pause' : 'Play'} ${name} video`}
      >
        {isPlaying ? (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7L8 5Z" />
          </svg>
        )}
      </button>
    </div>
  );
}

const AddToBagIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 224 224" fill="none" style={{ width: 24, height: 24 }}>
    <g stroke="currentColor" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 61 94 L 50 197 C 49 203, 53 207, 59 207 L 165 207 C 171 207, 175 203, 174 197 L 169 162" />
      <path d="M 62 94 C 63 88, 67 85, 73 85 L 151 85" />
      <path d="M 84 85 L 84 72 C 84 56, 94 48, 108 48 C 123 48, 134 57, 135 72 L 135 78" />
      <circle cx="84" cy="96" r="5" fill="currentColor" stroke="none" />
      <path d="M 172 89 L 172 133" />
      <path d="M 150 111 L 194 111" />
    </g>
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" style={{ width: 24, height: 24 }}>
    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function SpottedOnStars() {
  const { addItem } = useCart();
  const { addToast } = useToast();
  const [justAdded, setJustAdded] = useState<Set<string>>(new Set());

  const handleAddToCart = (product: typeof spottedProducts[0]) => {
    if (justAdded.has(product.id)) return;
    addItem({ id: product.id, name: product.name, category: product.category, salePrice: product.salePrice, originalPrice: product.originalPrice, image: product.image }, { openDrawer: false });
    addToast(`${product.name} added to bag`, 'success', product.image, true);
    setJustAdded((prev: Set<string>) => new Set(prev).add(product.id));
    setTimeout(() => setJustAdded((prev: Set<string>) => { const next = new Set(prev); next.delete(product.id); return next; }), 1800);
  };

  return (
    <motion.section
      className="spotted-section"
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={liftUp}
      transition={T.lift}
      style={{
        height: 'min-content',
        overflow: 'clip',
        flexFlow: 'column',
        alignItems: 'center',
        gap: 16,
        width: '100%',
        padding: 24,
        display: 'flex',
        position: 'relative',
      }}
    >
      {/* Section label */}
      <div style={{ display: 'flex', width: '100%', justifyContent: 'center', alignItems: 'center', gap: 16 }}>
        <h2 style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 18, fontWeight: 500, letterSpacing: '0.14em', lineHeight: '1em', color: 'var(--page-text-primary)', textTransform: 'uppercase', margin: 0, transition: 'color var(--theme-transition)' }}>
          Trending Now
        </h2>
      </div>

      {/* Subtitle */}
        <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, letterSpacing: '0.14em', lineHeight: '1.5em', textAlign: 'center', color: 'var(--page-text-secondary)', textTransform: 'uppercase', transition: 'color var(--theme-transition)' }}>
        OUR MOST-SOUGHT AFTER FRAGRANCES.
      </span>

      {/* Scrollable cards */}
      <div className="hide-scrollbar spotted-scroll" style={{ height: 'min-content', overflow: 'auto', flex: 'none', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16, width: '100%', padding: 0 }}>
        {spottedProducts.map((product, i) => (
          <motion.div
            key={product.id}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={liftUpSubtle}
            transition={{ ...T.quick, delay: i * 0.08 }}
            style={{ flexShrink: 0 }}
          >
            <Link
              to={`/product/${product.id}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
                padding: 0,
                textDecoration: 'none',
                flexShrink: 0,
              }}
            >
            {/* Video area */}
            <TrendingVideo media={PRODUCT_VIDEOS[product.id]} name={product.name} />

            {/* Product card — horizontal: image | info | cart */}
            <div className="spotted-card">
              {/* Product image */}
              <div className="spotted-card-img">
                 <img src={product.image} alt={product.name} loading="lazy" decoding="async" draggable={false} />
              </div>

              {/* Product info */}
              <div className="spotted-card-info">
                <span className="spotted-card-category">{product.category}</span>
                <span className="spotted-card-name">{product.name}</span>
                <div className="spotted-card-prices">
                  <span className="spotted-card-sale">₹{product.salePrice}</span>
                  <span className="spotted-card-original">₹{product.originalPrice}</span>
                </div>
              </div>

              {/* Add to cart button — exact pcard-bag from ProductCard */}
              <button
                type="button"
                className="pcard-bag spotted-bag"
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleAddToCart(product);
                }}
                aria-label={justAdded.has(product.id) ? `${product.name} added to bag` : `Add ${product.name} to bag`}
              >
                {justAdded.has(product.id) ? (
                  <>
                    <span className="pcard-bag-text">ADDED</span>
                    <CheckIcon />
                  </>
                ) : (
                  <>
                    <span className="pcard-bag-text">ADD TO CART</span>
                    <AddToBagIcon />
                  </>
                )}
              </button>
            </div>
          </Link>
          </motion.div>
        ))}
      </div>

      <style>{`
        .spotted-video-area {
          width: 270px;
          height: 320px;
          flex: none;
          border-radius: 24px;
          overflow: hidden;
          position: relative;
        }
        .spotted-video-toggle {
          position: absolute;
          left: 12px;
          bottom: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          padding: 0;
          color: #fff;
          background: rgba(20, 20, 18, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.7);
          border-radius: 50%;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          cursor: pointer;
          z-index: 2;
        }
        .spotted-video-toggle:hover {
          background: rgba(20, 20, 18, 0.75);
        }
        .spotted-card {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 270px;
          background-color: #efe8de;
          padding: 8px;
          box-sizing: border-box;
          border-radius: 12px;
          cursor: pointer;
          position: relative;
        }
        .spotted-card:hover {
          background-color: #efe8de;
        }
        .spotted-card-img {
          width: 56px;
          height: 56px;
          flex-shrink: 0;
          border-radius: 8px;
          overflow: hidden;
          background-color: #efe8de;
        }
        .spotted-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          display: block;
        }
        .spotted-card-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
          flex: 1;
          width: fit-content;
        }
        .spotted-card-category {
          font-family: "Instrument Sans", sans-serif;
          font-size: 10px;
          font-weight: 500;
          letter-spacing: 0.1em;
          line-height: 1em;
          color: #817767;
          text-transform: uppercase;
          width: fit-content;
        }
        .spotted-card-name {
          font-family: "Instrument Sans", sans-serif;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.04em;
          line-height: 1.2em;
          color: #1a1a1a;
          width: fit-content;
        }
        .spotted-card-prices {
          display: flex;
          align-items: baseline;
          gap: 6px;
          width: fit-content;
        }
        .spotted-card-sale {
          font-family: "Instrument Sans", sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: #1a1a1a;
        }
        .spotted-card-original {
          font-family: "Instrument Sans", sans-serif;
          font-size: 12px;
          color: #817767;
          text-decoration: line-through;
        }
        .spotted-bag {
          position: relative;
          top: 0;
          right: 0;
          background-color: #fafafa;
          border: none;
          color: #987000;
          flex-shrink: 0;
        }
        .spotted-bag:hover {
          background-color: #f4f1ea;
        }
        .spotted-card:hover .spotted-card-prices {
          background-color: #f4f1ea;
        }
        .spotted-card:has(.spotted-bag:hover) .spotted-card-info {
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .spotted-card-info {
          transition: opacity 0.3s ease;
        }
        .spotted-bag:focus-visible {
          outline: 2px solid #987000;
          outline-offset: 2px;
        }
        @media (max-width: 809.98px) {
          .spotted-section {
            padding: 24px 0 !important;
          }
          .spotted-scroll {
            overflow-x: auto !important;
            overflow-y: hidden !important;
            flex-wrap: nowrap !important;
            justify-content: flex-start !important;
            padding: 0 16px !important;
            gap: 12px !important;
          }
          .spotted-video-area {
            width: 220px;
            height: 280px;
          }
          .spotted-card {
            width: 220px;
            gap: 8px;
            padding: 6px;
          }
          .spotted-card-img {
            width: 44px;
            height: 44px;
          }
          .spotted-card-name {
            font-size: 12px;
          }
          .spotted-card-sale {
            font-size: 12px;
          }
          .spotted-card-original {
            font-size: 10px;
          }
        }
      `}</style>
    </motion.section>
  );
}
