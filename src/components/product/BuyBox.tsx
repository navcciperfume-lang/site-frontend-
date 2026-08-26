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

const ArrowRight = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#eeece6" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter" />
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
}: BuyBoxProps) {
  const { addItem } = useCart();
  const { addToast } = useToast();

  const handleAddToCart = () => {
    addItem({ id, name, category, salePrice, originalPrice, image, scentFeel }, { openDrawer: false });
    addToast('Your product has been added to cart!', 'success', image);
  };

  const handleShopNow = () => {
    addItem({ id, name, category, salePrice, originalPrice, image, scentFeel });
    addToast('Your product has been added to cart!', 'success', image);
  };

  return (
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
            color: '#171713',
            margin: 0,
          }}
        >
          {name}
        </p>

        {/* Price row */}
        <div style={{ display: 'flex', flexFlow: 'row', alignItems: 'center', gap: 10 }}>
          <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 20, fontWeight: 600, color: '#171713', margin: 0 }}>
            ${salePrice}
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
            MRP ${originalPrice}
          </p>
          {discount > 0 && (
            <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, fontWeight: 600, color: '#228B22', margin: 0, letterSpacing: '0.04em' }}>
              ${originalPrice - salePrice} OFF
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
            backgroundColor: 'transparent',
            border: '1px solid #171713',
            borderRadius: 64,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer',
            color: '#171713',
          }}
          aria-label="Add to cart"
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              fontWeight: 500,
              lineHeight: '1em',
              letterSpacing: '0.03em',
              color: '#171713',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            ADD TO CART
          </span>
          <AddToBagIcon />
        </button>

        <button
          type="button"
          onClick={handleShopNow}
          style={{
            height: 48,
            padding: 0,
            flex: '1 1 0',
            minWidth: 0,
            backgroundColor: '#171713',
            border: 'none',
            borderRadius: 64,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              fontWeight: 500,
              lineHeight: '1em',
              letterSpacing: '0.03em',
              color: '#f4f1ea',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            SHOP NOW
          </span>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
