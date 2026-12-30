import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_VIDEOS } from '../../data/productVideos';
import { products } from '../../data/products';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { AddToBagIcon } from '../cards/ProductCard';
import { SmartVideo } from '../ui/SmartVideo';

const productIds = Object.keys(PRODUCT_VIDEOS);

export function HeroCarousel() {
  const [productId] = useState(() => productIds[Math.floor(Math.random() * productIds.length)]);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();
  const { addToast } = useToast();
  const media = PRODUCT_VIDEOS[productId];
  const product = products.find((item) => item.id === productId);

  if (!product || !media) return null;

  const handleAddToCart = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (justAdded) return;
    addItem({ id: product.id, name: product.name, category: product.category, salePrice: product.salePrice, originalPrice: product.originalPrice, image: product.image, scentFeel: product.scentFeel }, { openDrawer: false });
    addToast(`${product.name} added to bag`, 'success', product.image, true);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section id="hero" className="landing-video-hero">
      <SmartVideo
        src={media.src}
        poster={media.poster}
        preload="auto"
        rootMargin="300px"
        aria-label={`${productId.replace(/-/g, ' ')} product video`}
      />
      <div className="landing-video-hero-shade" aria-hidden="true" />
      <Link className="landing-video-hero-cta" to={`/product/${productId}`}>
        SHOP NOW
      </Link>
      <div className="landing-video-product-card">
        <Link to={`/product/${productId}`} className="landing-video-product-link" aria-label={`View ${product.name}`}>
          <img src={product.image} alt="" loading="eager" decoding="async" />
          <span className="landing-video-product-copy">
            <span className="landing-video-product-category">{product.category}</span>
            <strong>{product.name}</strong>
            <small>{product.scentFeel || `${product.volume} Eau de Parfum`}</small>
          </span>
        </Link>
        <button type="button" className="landing-video-product-bag" onClick={handleAddToCart} aria-label={justAdded ? `${product.name} added to bag` : `Add ${product.name} to bag`}>
          {justAdded ? <span aria-hidden="true">&#10003;</span> : <AddToBagIcon />}
        </button>
      </div>
    </section>
  );
}
