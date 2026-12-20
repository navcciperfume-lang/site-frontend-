import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_VIDEOS } from '../../data/productVideos';

const products = Object.keys(PRODUCT_VIDEOS);

export function HeroCarousel() {
  const [productId] = useState(() => products[Math.floor(Math.random() * products.length)]);
  const video = PRODUCT_VIDEOS[productId];

  return (
    <section id="hero" className="landing-video-hero">
      <video autoPlay muted loop playsInline aria-label={`${productId.replace(/-/g, ' ')} product video`}>
        <source src={video} type="video/mp4" />
      </video>
      <div className="landing-video-hero-shade" aria-hidden="true" />
      <Link className="landing-video-hero-cta" to={`/product/${productId}`}>
        SHOP NOW
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
    </section>
  );
}
