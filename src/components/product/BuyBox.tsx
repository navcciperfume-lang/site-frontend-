import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

interface BuyBoxProps {
  id: string;
  category: string;
  volume: string;
  name: string;
  salePrice: number;
  originalPrice: number;
  discount: number;
  image: string;
  scentFeel?: string;
  /** When true, the "VIEW PRODUCT" link becomes a "SHOP NOW" button that adds to cart + opens drawer */
  showShopNow?: boolean;
}

const AddToBagIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="13.5 12.25 168 168" fill="none" style={{ width: 24, height: 24 }}>
    <path d="M50 63.5H31L20 169.5H155L151 127" stroke="currentColor" strokeWidth="13" strokeLinejoin="miter" />
    <path d="M31 63.5L117 64.0119" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M57.6045 65C56.7467 60.0896 56.8024 55.0215 57.7678 50.1384C58.7331 45.2553 60.5857 40.671 63.2001 36.6953C65.8146 32.7196 69.1301 29.4453 72.9224 27.0937C76.7147 24.7421 80.8955 23.368 85.1821 23.0643C89.4687 22.7607 93.7612 23.5345 97.7695 25.3335C101.778 27.1325 105.408 29.9147 108.416 33.4921C111.423 37.0695 113.737 41.3587 115.202 46.0697C116.666 50.7807 117.247 55.8036 116.904 60.7991" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M59 63.5V81" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M145 51V111M115 81H175" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M59 93.5C63.1421 93.5 66.5 90.1421 66.5 86C66.5 81.8579 63.1421 78.5 59 78.5C54.8579 78.5 51.5 81.8579 51.5 86C51.5 90.1421 54.8579 93.5 59 93.5Z" fill="currentColor" />
  </svg>
);

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ArrowRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="buybox-arrow">
    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function BuyBox({
  id,
  category,
  volume,
  name,
  salePrice,
  originalPrice,
  discount,
  image,
  scentFeel,
  showShopNow = false,
}: BuyBoxProps) {
  const { addItem } = useCart();
  const { addToast } = useToast();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = useCallback(() => {
    if (justAdded) return;
    addItem({ id, name, category, salePrice, originalPrice, image, scentFeel }, { openDrawer: false });
    addToast(`${name} added to bag`, 'success', image, true);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  }, [justAdded, id, name, category, salePrice, originalPrice, image, scentFeel, addItem, addToast]);

  const handleShopNow = useCallback(() => {
    addItem({ id, name, category, salePrice, originalPrice, image, scentFeel }, { openDrawer: true });
    addToast(`${name} added to bag`, 'success', image, true);
  }, [id, name, category, salePrice, originalPrice, image, scentFeel, addItem, addToast]);

  return (
    <>
    <div
      style={{
        backgroundColor: 'transparent',
        width: '100%',
        padding: '32px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        boxSizing: 'border-box',
      }}
    >
      {/* Product info: category / volume, name, prices, badge */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
        }}
      >
        {/* Category + Volume row */}
        <div style={{ display: 'flex', flexFlow: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <p
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 14,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#817767',
              margin: 0,
            }}
          >
            {category}
          </p>
          <p
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              fontStyle: 'italic',
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
              color: '#817767',
              margin: 0,
            }}
          >
            {volume}
          </p>
        </div>

        {/* Product name */}
        <p
          style={{
            fontFamily: '"Instrument Serif", serif',
            fontSize: 32,
            fontWeight: 400,
            lineHeight: '1em',
            color: '#1a1a1a',
            margin: 0,
          }}
        >
          {name}
        </p>

        {/* Price row */}
        <div style={{ display: 'flex', flexFlow: 'row', alignItems: 'center', gap: 10 }}>
          <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 20, fontWeight: 600, color: '#1a1a1a', margin: 0 }}>
            ₹{salePrice}
          </p>
          <p
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 16,
              fontWeight: 500,
              color: 'rgba(23, 23, 19, 0.48)',
              textDecoration: 'line-through',
              margin: 0,
            }}
          >
            MRP ₹{originalPrice}
          </p>
          {discount > 0 && (
            <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, fontWeight: 600, color: '#228B22', margin: 0, letterSpacing: '0.04em' }}>
              ₹{originalPrice - salePrice} OFF
            </p>
          )}
        </div>
      </div>

      {/* Buttons row */}
      <div
        style={{
          display: 'flex',
          flexFlow: 'row',
          gap: 12,
          width: '100%',
          marginTop: 8,
        }}
      >
        <button
          type="button"
          onClick={handleAddToCart}
          style={{
            height: 48,
            padding: 0,
            flex: '1 1 0',
            minWidth: 0,
            backgroundColor: justAdded ? '#228B22' : 'transparent',
            border: justAdded ? 'none' : '1px solid rgba(23, 23, 19, 0.32)',
            borderRadius: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 8,
            cursor: justAdded ? 'default' : 'pointer',
            color: justAdded ? '#fff' : '#1a1a1a',
            transition: 'background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease',
          }}
          onMouseEnter={(e) => { if (!justAdded) { e.currentTarget.style.backgroundColor = '#1a1a1a'; e.currentTarget.style.color = '#f4f1ea'; e.currentTarget.style.borderColor = '#1a1a1a'; } }}
          onMouseLeave={(e) => { if (!justAdded) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#1a1a1a'; e.currentTarget.style.borderColor = 'rgba(23, 23, 19, 0.32)'; } }}
          aria-label={justAdded ? `${name} added to bag` : 'Add to cart'}
        >
          {justAdded ? (
            <>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 12,
                  fontWeight: 600,
                  lineHeight: '1em',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase' as const,
                  whiteSpace: 'nowrap',
                }}
              >
                ADDED TO BAG
              </span>
              <CheckIcon />
            </>
          ) : (
            <>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  fontFamily: '"Instrument Sans", sans-serif',
                  fontSize: 12,
                  fontWeight: 600,
                  lineHeight: '1em',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase' as const,
                  whiteSpace: 'nowrap',
                }}
              >
                ADD TO CART
              </span>
              <AddToBagIcon />
            </>
          )}
        </button>

        {showShopNow ? (
          <button
            type="button"
            onClick={handleShopNow}
            className="buybox-shop-btn"
            style={{
              height: 48,
              padding: 0,
              flex: '1 1 0',
              minWidth: 0,
              backgroundColor: '#1a1a1a',
              border: 'none',
              borderRadius: 0,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 8,
              cursor: 'pointer',
              color: '#f4f1ea',
              transition: 'opacity 0.18s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.85'; }}
            onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
          >
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 12,
                fontWeight: 600,
                lineHeight: '1em',
                letterSpacing: '0.06em',
                textTransform: 'uppercase' as const,
                whiteSpace: 'nowrap',
              }}
            >
              SHOP NOW
            </span>
            <ArrowRight />
          </button>
        ) : (
        <Link
          to={`/product/${id}`}
          className="buybox-shop-btn"
          style={{
            height: 48,
            padding: 0,
            flex: '1 1 0',
            minWidth: 0,
            backgroundColor: '#1a1a1a',
            border: 'none',
            borderRadius: 0,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer',
            color: '#f4f1ea',
            transition: 'opacity 0.18s ease',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.85'; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 12,
              fontWeight: 600,
              lineHeight: '1em',
              letterSpacing: '0.06em',
              textTransform: 'uppercase' as const,
              whiteSpace: 'nowrap',
            }}
          >
            VIEW PRODUCT
          </span>
          <ArrowRight />
        </Link>
        )}
      </div>
    </div>

      <style>{`
        .buybox-shop-btn:hover .buybox-arrow {
          transform: translateX(3px);
        }
        .buybox-arrow {
          transition: transform 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          flex-shrink: 0;
        }
      `}</style>
    </>
  );
}
