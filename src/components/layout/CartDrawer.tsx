import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export function CartDrawer() {
  const { items, removeItem, updateQuantity, totalItems, totalPrice, isOpen, closeCart } = useCart();
  const drawerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, closeCart]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`cart-backdrop ${isOpen ? 'cart-backdrop--open' : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className={`cart-drawer ${isOpen ? 'cart-drawer--open' : ''}`}
        role="dialog"
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="cart-header">
          <h2 className="cart-heading">
            MY CART {totalItems > 0 && <span className="cart-count">({totalItems})</span>}
          </h2>
          <button type="button" className="cart-close" onClick={closeCart} aria-label="Close cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="cart-divider" />

        {/* Empty state */}
        {items.length === 0 ? (
          <div className="cart-empty">
            <svg className="cart-empty-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M 12.625 8.25 L 12.625 3.75 C 12.625 1.679 10.947 0 8.875 0 C 6.804 0 5.125 1.679 5.125 3.75 L 5.125 8.25 M 16.481 6.257 L 17.745 18.257 C 17.815 18.922 17.294 19.5 16.626 19.5 L 1.125 19.5 C 0.457 19.5 -0.064 18.922 0.006 18.257 L 1.269 6.257 C 1.33 5.685 1.813 5.25 2.388 5.25 L 15.363 5.25 C 15.938 5.25 16.421 5.685 16.481 6.257 Z M 5.5 8.25 C 5.5 8.457 5.333 8.625 5.125 8.625 C 4.918 8.625 4.75 8.457 4.75 8.25 C 4.75 8.043 4.918 7.875 5.125 7.875 C 5.333 7.875 5.5 8.043 5.5 8.25 Z M 13 8.25 C 13 8.457 12.833 8.625 12.625 8.625 C 12.418 8.625 12.25 8.457 12.25 8.25 C 12.25 8.043 12.418 7.875 12.625 7.875 C 12.833 7.875 13 8.043 13 8.25 Z"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
                transform="translate(3.125 2.25)"
              />
            </svg>
            <h3 className="cart-empty-heading">YOUR CART IS EMPTY</h3>
            <p className="cart-empty-text">Find a fragrance that feels like you. A complimentary sample in every order.</p>
            <Link to="/shop" className="cart-empty-cta" onClick={closeCart}>
              EXPLORE FRAGRANCES
            </Link>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="cart-items">
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-img">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="cart-item-info">
                    <div className="cart-item-top">
                      <div className="cart-item-details">
                        <span className="cart-item-name">{item.name}</span>
                        {item.scentFeel && <span className="cart-item-scent">{item.scentFeel}</span>}
                      </div>
                      <span className="cart-item-price">₹{item.salePrice}</span>
                    </div>
                    <div className="cart-item-bottom">
                      <div className="cart-qty">
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                          style={item.quantity <= 1 ? { opacity: 0.3, cursor: 'not-allowed' } : undefined}
                        >
                          −
                        </button>
                        <span className="cart-qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="cart-item-remove"
                        onClick={() => removeItem(item.id)}
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Complimentary sample message */}
            <div className="cart-sample-msg">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
              </svg>
              <span>EVERY FRAGRANCE INCLUDES A COMPLIMENTARY SAMPLE.</span>
            </div>

            <div className="cart-divider" />

            {/* Shipping + Total */}
            <div className="cart-summary">
              <div className="cart-summary-row">
                <span>SHIPPING</span>
                <span>FREE</span>
              </div>
              <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 11, color: 'var(--page-text-secondary, #817767)', margin: '4px 0 0', letterSpacing: '0.02em', lineHeight: '1.5em' }}>
                Estimated delivery: 5–7 business days
              </p>
              <div className="cart-divider" />
              <div className="cart-summary-row cart-summary-total">
                <span>TOTAL</span>
                <span>₹{totalPrice}</span>
              </div>
            </div>

            <div className="cart-divider" />

            {/* Checkout */}
            <div className="cart-checkout">
              <button type="button" className="cart-checkout-btn" onClick={() => { closeCart(); navigate('/checkout'); }}>
                <span>PROCEED TO CHECKOUT</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                </svg>
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
