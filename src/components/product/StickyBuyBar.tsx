import { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

interface StickyBuyBarProps {
  id: string;
  name: string;
  salePrice: number;
  originalPrice: number;
  image: string;
  category: string;
  scentFeel?: string;
}

const CartIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <path d="M12.625 8.25V3.75C12.625 1.679 10.947 0 8.875 0C6.804 0 5.125 1.679 5.125 3.75V8.25M16.481 6.257L17.745 18.257C17.815 18.922 17.294 19.5 16.626 19.5H1.125C0.457 19.5 -0.064 18.922 0.006 18.257L1.269 6.257C1.33 5.685 1.813 5.25 2.388 5.25H15.363C15.938 5.25 16.421 5.685 16.481 6.257Z" stroke="#171713" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter" />
  </svg>
);

const PlusIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <path d="M12 5V19" stroke="#171713" strokeWidth="2.5" strokeLinecap="butt" />
    <path d="M5 12H19" stroke="#171713" strokeWidth="2.5" strokeLinecap="butt" />
  </svg>
);

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#eeece6" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter" />
  </svg>
);

export function StickyBuyBar({ id, name, salePrice, originalPrice, image, category, scentFeel }: StickyBuyBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const { addItem } = useCart();
  const { addToast } = useToast();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Spacer for mobile */}
      <div className="hidden-desktop" style={{ height: 91 }} />

      {/* Sticky Bar */}
      <div
        className="hidden-desktop"
        style={{
          position: 'fixed',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          height: 91,
          zIndex: 4,
          backgroundColor: '#f4f1ea',
          flexFlow: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%',
          maxWidth: 480,
          padding: '8px 16px',
          display: isVisible ? 'flex' : 'none',
          borderTop: '1px solid rgba(0,0,0,0.1)',
          boxSizing: 'border-box',
        }}
      >
        {/* Left: Price info */}
        <div style={{ flexFlow: 'row', gap: 16, display: 'flex', alignItems: 'center' }}>
          {/* Price column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' }}>
            <p
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                fontWeight: 600,
                textAlign: 'center',
                color: '#171713',
                margin: 0,
              }}
            >
              ${salePrice}
            </p>
            <p
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                fontWeight: 500,
                textAlign: 'center',
                color: 'rgba(23, 23, 19, 0.48)',
                textDecoration: 'line-through',
                margin: 0,
              }}
            >
              ${originalPrice}
            </p>
          </div>

          {/* Product name */}
          <p
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.14em',
              lineHeight: '1em',
              color: '#171713',
              margin: 0,
              textTransform: 'uppercase',
            }}
          >
            {name}
          </p>
        </div>

        {/* Right: Action buttons */}
        <div style={{ flexFlow: 'row', gap: 0, padding: '0 0 0 4px', display: 'flex' }}>
          {/* Add to Cart button */}
          <div
            onClick={() => {
              addItem({ id, name, salePrice, originalPrice, image, category, scentFeel }, { openDrawer: false });
              addToast('Your product has been added to cart!', 'success', image);
            }}
            style={{
              height: 48,
              position: 'relative',
              display: 'flex',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                height: '100%',
                overflow: 'clip',
                flexFlow: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 0,
                width: 'min-content',
                padding: '4px 8px',
                display: 'flex',
                position: 'relative',
                borderRadius: 8,
              }}
            >
              <div
                style={{
                  backgroundColor: 'rgb(250, 250, 250)',
                  borderRadius: 31,
                  height: 'min-content',
                  overflow: 'clip',
                  flexFlow: 'row',
                  flex: 'none',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 0,
                  width: 'min-content',
                  padding: 0,
                  zIndex: 1,
                  position: 'absolute',
                  top: 16,
                  right: 6,
                  display: 'flex',
                }}
              >
                <PlusIcon />
                <CartIcon />
              </div>
            </div>
          </div>

          {/* Shop Now button */}
          <div
            onClick={() => {
              addItem({ id, name, salePrice, originalPrice, image, category, scentFeel });
              addToast('Your product has been added to cart!', 'success', image);
            }}
            style={{
              flex: 'none',
              width: 131,
              height: 40,
              position: 'relative',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                backgroundColor: 'rgb(23, 23, 19)',
                height: '100%',
                width: '100%',
                borderRadius: 64,
                flexFlow: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 8,
                padding: 0,
                display: 'flex',
                position: 'relative',
                overflow: 'visible',
              }}
            >
              <div
                style={{
                  flexFlow: 'row',
                  flex: '1 0 0',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 4,
                  width: '1px',
                  height: 'min-content',
                  padding: '12px 16px',
                  display: 'flex',
                  position: 'relative',
                  overflow: 'visible',
                }}
              >
                <p
                  style={{
                    fontFamily: '"Instrument Sans", sans-serif',
                    fontSize: 13,
                    fontWeight: 500,
                    letterSpacing: '0.03em',
                    lineHeight: '1em',
                    color: 'rgb(244, 241, 234)',
                    textTransform: 'uppercase',
                    margin: 0,
                  }}
                >
                  SHOP NOW
                </p>
                <ArrowRight />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 1200px) {
          .hidden-desktop {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
