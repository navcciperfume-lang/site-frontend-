import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

interface CompactBuyBarProps {
  id: string;
  name: string;
  salePrice: number;
  originalPrice: number;
  image: string;
  category: string;
  scentFeel?: string;
  volume: string;
  discount: number;
  visible: boolean;
  navHeight: number;
}

const CompactAddToBagIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="13.5 12.25 168 168" fill="none" style={{ width: 16, height: 16 }}>
    <path d="M50 63.5H31L20 169.5H155L151 127" stroke="currentColor" strokeWidth="13" strokeLinejoin="miter" />
    <path d="M31 63.5L117 64.0119" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M57.6045 65C56.7467 60.0896 56.8024 55.0215 57.7678 50.1384C58.7331 45.2553 60.5857 40.671 63.2001 36.6953C65.8146 32.7196 69.1301 29.4453 72.9224 27.0937C76.7147 24.7421 80.8955 23.368 85.1821 23.0643C89.4687 22.7607 93.7612 23.5345 97.7695 25.3335C101.778 27.1325 105.408 29.9147 108.416 33.4921C111.423 37.0695 113.737 41.3587 115.202 46.0697C116.666 50.7807 117.247 55.8036 116.904 60.7991" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M59 63.5V81" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M145 51V111M115 81H175" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M59 93.5C63.1421 93.5 66.5 90.1421 66.5 86C66.5 81.8579 63.1421 78.5 59 78.5C54.8579 78.5 51.5 81.8579 51.5 86C51.5 90.1421 54.8579 93.5 59 93.5Z" fill="currentColor" />
  </svg>
);

const CompactArrowRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter" />
  </svg>
);

export function CompactBuyBar({
  id,
  name,
  salePrice,
  originalPrice,
  image,
  category,
  scentFeel,
  volume,
  discount,
  visible,
  navHeight,
}: CompactBuyBarProps) {
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleAddToCart = () => {
    addItem({ id, name, category, salePrice, originalPrice, image, scentFeel });
  };

  const handleShopNow = () => {
    addItem({ id, name, category, salePrice, originalPrice, image, scentFeel }, { openDrawer: false });
    navigate('/checkout');
  };

  return (
    <div
      className="pd-compact-bar"
      style={{
        position: 'sticky',
        top: navHeight,
        zIndex: 20,
        visibility: visible ? 'visible' : 'hidden',
        transform: visible ? 'translateY(0)' : isMobile ? 'translateY(100%)' : 'translateY(-100%)',
        transition: 'transform 0.25s cubic-bezier(0.33, 1, 0.68, 1), visibility 0s',
        pointerEvents: visible ? 'auto' : 'none',
        willChange: 'transform',
      }}
    >
      <div className="pd-compact-bar-inner">
        {/* Thumbnail */}
        <img
          className="pd-compact-bar-thumb"
          src={image}
          alt={name}
          draggable={false}
        />

        {/* Info: name + price */}
        <div className="pd-compact-bar-info">
          <p className="pd-compact-bar-name">{name}</p>
          <div className="pd-compact-bar-price">
            <span className="pd-compact-bar-sale-price">${salePrice}</span>
            {discount > 0 && (
              <>
                <span className="pd-compact-bar-original-price">${originalPrice}</span>
                <span className="pd-compact-bar-discount-badge">{discount}% OFF</span>
              </>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="pd-compact-bar-actions">
          <button
            type="button"
            onClick={handleAddToCart}
            className="pd-compact-btn pd-compact-btn-outline"
            aria-label="Add to cart"
          >
            <span className="pd-compact-btn-label">ADD TO CART</span>
            <CompactAddToBagIcon />
          </button>
          <button
            type="button"
            onClick={handleShopNow}
            className="pd-compact-btn pd-compact-btn-dark"
          >
            <span className="pd-compact-btn-label">SHOP NOW</span>
            <CompactArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
