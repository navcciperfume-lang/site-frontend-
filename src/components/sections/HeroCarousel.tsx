import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_VIDEOS } from '../../data/productVideos';
import { products } from '../../data/products';

const productIds = Object.keys(PRODUCT_VIDEOS);

export function HeroCarousel() {
  const [productId] = useState(() => productIds[Math.floor(Math.random() * productIds.length)]);
  const video = PRODUCT_VIDEOS[productId];
  const product = products.find((item) => item.id === productId);

  if (!product) return null;

  return (
    <section id="hero" className="landing-video-hero">
      <video autoPlay muted loop playsInline aria-label={`${productId.replace(/-/g, ' ')} product video`}>
        <source src={video} type="video/mp4" />
      </video>
      <div className="landing-video-hero-shade" aria-hidden="true" />
      <Link className="landing-video-hero-cta" to={`/product/${productId}`}>
        SHOP NOW
      </Link>
      <Link className="landing-video-product-card" to={`/product/${productId}`} aria-label={`View ${product.name}`}>
        <img src={product.image} alt="" loading="eager" />
        <span className="landing-video-product-copy">
          <span className="landing-video-product-category">{product.category}</span>
          <strong>{product.name}</strong>
          <small>{product.scentFeel || `${product.volume} Eau de Parfum`}</small>
        </span>
        <span className="landing-video-product-arrow" aria-hidden="true">&#8599;</span>
      </Link>
    </section>
  );
}
