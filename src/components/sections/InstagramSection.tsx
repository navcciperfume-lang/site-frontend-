import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { liftUp, T, viewport } from '../../hooks/useScrollReveal';
import { API_CONFIG } from '../../config';
import { fetchWithTimeout } from '../../services/http';

interface InstagramImage {
  image: string;
  alt: string;
  link_url: string;
}

const DEFAULT_IMAGES: InstagramImage[] = [
  { image: '/images/love-drop-orange.webp', alt: 'NAVCCI Love Drop', link_url: 'https://instagram.com/navcci.perfume' },
  { image: '/images/teen-hug-product.webp', alt: 'NAVCCI Teen Hug', link_url: 'https://instagram.com/navcci.perfume' },
  { image: '/images/musky-forest-luxury.webp', alt: 'NAVCCI Musky Forest', link_url: 'https://instagram.com/navcci.perfume' },
  { image: '/images/xoom-lady-dusty-rose.webp', alt: 'NAVCCI Xoom Lady', link_url: 'https://instagram.com/navcci.perfume' },
];

export function InstagramSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [images, setImages] = useState<InstagramImage[]>(DEFAULT_IMAGES);
  const [handle, setHandle] = useState('@navcci.perfume');
  const [url, setUrl] = useState('https://instagram.com/navcci.perfume');
  const [established, setEstablished] = useState('HOUSE OF NAVCCI');

  useEffect(() => {
    fetchWithTimeout(`${API_CONFIG.baseUrl}/wp-json/navcci/v1/instagram`)
      .then(r => r.ok ? r.json() : null)
      .then(d => {
        if (d) {
          if (d.handle) setHandle(d.handle);
          if (d.url) setUrl(d.url);
          if (d.established) setEstablished(d.established);
          if (d.images?.length > 0) setImages(d.images);
        }
      })
      .catch(() => {});
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const galleryX = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section className="ig-section" ref={sectionRef}>
      <motion.div
        className="ig-inner"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={liftUp}
        transition={T.lift}
      >
        <div className="ig-text">
          <span className="ig-established">{established}</span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="ig-handle"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
            {handle}
          </a>
        </div>

        <div className="ig-images">
          <div className="ig-gallery-track">
            {images.map((img, i) => (
              <a
                key={img.image + i}
                href={img.link_url}
                target="_blank"
                rel="noopener noreferrer"
                 className="ig-img-link"
               >
                 <img src={img.image} alt={img.alt} loading="lazy" draggable={false} />
               </a>
            ))}
          </div>
        </div>
      </motion.div>

      <style>{`
        .ig-section {
          width: 100%;
          border-top: 1px solid var(--page-border);
          border-bottom: 1px solid var(--page-border);
        }
        .ig-inner {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          gap: 32px;
          max-width: 1200px;
          margin: 0 auto;
          padding: 48px 48px;
        }
        .ig-text {
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex-shrink: 0;
        }
        .ig-established {
          font-family: "Instrument Sans", sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.14em;
          line-height: 1em;
          color: var(--page-text-primary);
          text-transform: uppercase;
          transition: color var(--theme-transition);
        }
        .ig-handle {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: "Instrument Sans", sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.04em;
          line-height: 1em;
          color: var(--page-text-secondary);
          text-decoration: none;
          transition: color var(--theme-transition);
        }
        .ig-handle:hover {
          color: var(--page-text-primary);
        }
        .ig-handle svg {
          flex-shrink: 0;
        }
        .ig-images {
          display: flex;
          flex-direction: row;
          gap: 8px;
        }
        .ig-gallery-track {
          display: flex;
          flex-direction: row;
          gap: 8px;
        }
        .ig-img-link {
          display: block;
          width: 100px;
          height: 100px;
          flex-shrink: 0;
          border-radius: 4px;
          overflow: hidden;
        }
        .ig-img-link img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }
        .ig-img-link:hover img {
          transform: scale(1.05);
        }
        @media (max-width: 809.98px) {
          .ig-inner {
            flex-direction: column;
            align-items: flex-start;
            gap: 24px;
            padding: 36px 32px;
          }
          .ig-images {
            width: 100%;
            justify-content: flex-start;
          }
          .ig-img-link {
            width: calc(25% - 6px);
            height: auto;
            aspect-ratio: 1;
          }
        }
        @media (max-width: 540px) {
          .ig-inner {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 32px 20px;
          }
          .ig-text {
            flex-shrink: 0;
          }
          .ig-established {
            font-size: 10px;
          }
          .ig-handle {
            font-size: 10px;
            gap: 6px;
          }
          .ig-images {
            overflow: hidden;
            flex-shrink: 0;
            flex: 1;
            min-width: 0;
            justify-content: flex-start;
          }
          .ig-gallery-track {
            gap: 6px;
          }
          .ig-img-link {
            width: 68px;
            height: 68px;
            aspect-ratio: 1;
          }
        }
      `}</style>
    </section>
  );
}
