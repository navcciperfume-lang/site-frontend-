import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import type { Product } from '../../types';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

interface ProductCardProps {
  product: Product;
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

const DURATION = 0.5;
const EASE = [0.4, 0, 0.2, 1] as const;

export function ProductCard({ product }: ProductCardProps) {
  const allImages = product.images && product.images.length > 1 ? product.images : [product.image];
  const hasSecondImage = allImages.length > 1;
  const [isHovered, setIsHovered] = useState(false);
  const { addItem } = useCart();
  const { addToast } = useToast();

  const handleAddToCart = () => {
    addItem({ id: product.id, name: product.name, category: product.category, salePrice: product.salePrice, originalPrice: product.originalPrice, image: product.image, scentFeel: product.scentFeel }, { openDrawer: false });
    addToast('Your product has been added to cart!', 'success', product.image);
  };

  const handleShopNow = () => {
    addItem(
      { id: product.id, name: product.name, category: product.category, salePrice: product.salePrice, originalPrice: product.originalPrice, image: product.image, scentFeel: product.scentFeel },
    );
    addToast('Your product has been added to cart!', 'success', product.image);
  };

  return (
    <article
      className="pcard"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.slug || product.id}`} className="pcard-media" aria-label={product.name}>
        {/* ── PRIMARY IMAGE ── 138×164 centered, slides out on hover */}
        <motion.img
          src={allImages[0]}
          alt={product.name}
          loading="lazy"
          draggable={false}
          animate={{ x: isHovered && hasSecondImage ? '-100%' : '0%' }}
          transition={{ duration: DURATION, ease: EASE }}
          style={{
            position: 'absolute',
            width: 189,
            height: 264,
            top: 'calc(50% - 132px)',
            left: 'calc(50% - 94.5px)',
            objectFit: 'contain',
            objectPosition: 'center',
            pointerEvents: 'none',
            zIndex: 0,
            willChange: 'transform',
          }}
        />

        {/* ── SECONDARY IMAGE ── Enters from right on hover, fills entire container */}
        {hasSecondImage && (
          <motion.img
            src={allImages[1]}
            alt={product.name}
            draggable={false}
            initial={{ x: '100%' }}
            animate={{ x: isHovered ? '0%' : '100%' }}
            transition={{ duration: DURATION, ease: EASE }}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              pointerEvents: 'none',
              zIndex: 1,
              willChange: 'transform',
            }}
          />
        )}

        <button
          type="button"
          className="pcard-bag"
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleAddToCart();
          }}
          aria-label={`Add ${product.name} to bag`}
        >
          <span className="pcard-bag-text">ADD TO CART</span>
          <AddToBagIcon />
        </button>
      </Link>

      {product.scentFeel && (
        <p className="pcard-scent">{product.scentFeel}</p>
      )}

      <div className="pcard-info">
        <p className="pcard-category">{product.category}</p>

        <div className="pcard-row">
          <Link to={`/product/${product.slug || product.id}`} className="pcard-name">
            {product.name}
          </Link>
          <div className="pcard-prices-badge">
            <div className="pcard-prices-top">
              <span className="pcard-now">${product.salePrice}</span>
              <span className="pcard-was">MRP <span className="pcard-was-price">${product.originalPrice}</span></span>
            </div>
            {product.discount > 0 && <span className="pcard-badge">${product.originalPrice - product.salePrice} OFF</span>}
          </div>
        </div>
      </div>

      <div className="pcard-cta">
        <button type="button" className="pcard-shop" onClick={handleShopNow}>
          SHOP NOW <svg className="pcard-shop-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter" style={{ width: 16, height: 16 }}><path d="M5 12H19M19 12L12 5M19 12L12 19" /></svg>
        </button>
      </div>
    </article>
  );
}
