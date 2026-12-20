import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { createOrder } from '../services/orders';
import { isLoggedIn } from '../services/auth';

type Step = 'cart' | 'checkout' | 'payment';

const steps: { key: Step; label: string }[] = [
  { key: 'cart', label: 'CART' },
  { key: 'checkout', label: 'CHECKOUT' },
  { key: 'payment', label: 'PAYMENT' },
];

function ProgressBar({ current, filtersX, filtersBorderScale, trackRef, groupRef }: {
  current: Step;
  filtersX: ReturnType<typeof useTransform<number, number>>;
  filtersBorderScale: ReturnType<typeof useTransform<number, number>>;
  trackRef: React.RefObject<HTMLDivElement>;
  groupRef: React.RefObject<HTMLDivElement>;
}) {
  const idx = steps.findIndex((s) => s.key === current);
  return (
    <div className="shop-sticky-filters-track checkout-progress-track" ref={trackRef}>
      <motion.div className="shop-sticky-filters-inner checkout-progress-inner" ref={groupRef} style={{ x: filtersX }}>
        {steps.map((step, i) => (
          <div key={step.key} className={`checkout-progress-step ${i < idx ? 'done' : i === idx ? 'active' : 'inactive'}`}>
            <span className="checkout-progress-dot" />
            <span className="checkout-progress-label">{step.label}</span>
          </div>
        ))}
      </motion.div>
      <motion.div className="shop-sticky-filters-border" style={{ scaleX: filtersBorderScale }} />
    </div>
  );
}

function Input({ label, placeholder, type = 'text', required = false, colSpan = 1 }: {
  label: string; placeholder: string; type?: string; required?: boolean; colSpan?: number;
}) {
  return (
    <div className={`checkout-field ${colSpan === 2 ? 'checkout-field--full' : ''}`}>
      <label className="checkout-label">{label}</label>
      <input type={type} placeholder={placeholder} required={required} className="checkout-input" />
    </div>
  );
}

export function Checkout() {
  const { items, totalPrice, removeItem, updateQuantity, openCart, clearCart } = useCart();
  const [step, setStep] = useState<Step>('checkout');
  const [delivery, setDelivery] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking' | 'wallet'>('card');
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const filtersRef = useRef<HTMLElement>(null);
  const filtersTrackRef = useRef<HTMLDivElement>(null);
  const filtersGroupRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 810;

  // Title slides left + fades (same as Shop)
  const titleX = useTransform(scrollYProgress, [0, 0.6], [0, isMobile || prefersReducedMotion ? 0 : -1500]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [1, isMobile || prefersReducedMotion ? 1 : 0]);

  // Progress bar animation (same as Shop submenu)
  const [filterMetrics, setFilterMetrics] = useState({ trackWidth: 0, groupWidth: 0 });
  useLayoutEffect(() => {
    const update = () => {
      if (filtersTrackRef.current && filtersGroupRef.current) {
        setFilterMetrics({
          trackWidth: filtersTrackRef.current.offsetWidth,
          groupWidth: filtersGroupRef.current.offsetWidth,
        });
      }
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  const { trackWidth, groupWidth } = filterMetrics;
  const centerShift = trackWidth > groupWidth ? -(trackWidth - groupWidth) / 2 : 0;
  const restBorderScale = trackWidth > 0 ? Math.min(groupWidth / trackWidth, 1) : 1;

  const filtersX = useTransform(scrollYProgress, [0, 0.55], [0, isMobile || prefersReducedMotion ? 0 : centerShift]);
  const filtersBorderScale = useTransform(
    scrollYProgress,
    [0, 0.55],
    [restBorderScale, isMobile || prefersReducedMotion ? restBorderScale : 1],
  );

  const handleProceed = async () => {
    if (step === 'checkout') {
      setStep('payment');
      return;
    }

    if (step === 'payment') {
      setOrderLoading(true);
      setOrderError(null);
      try {
        await createOrder({
          billing: {
            first_name: 'Customer',
            last_name: '',
            address_1: '123 Default Address',
            city: 'Mumbai',
            state: 'Maharashtra',
            postcode: '400001',
            country: 'IN',
            email: 'customer@example.com',
            phone: '+91 000 000 0000',
          },
          payment_method: paymentMethod === 'card' ? 'razorpay' : 'cod',
        });
        setOrderSuccess(true);
        clearCart();
      } catch (err) {
        setOrderError(err instanceof Error ? err.message : 'Failed to place order. Please try again.');
      } finally {
        setOrderLoading(false);
      }
    }
  };

  const subtotal = totalPrice;
  const shipping = delivery === 'express' ? 15 : 0;
  const total = subtotal + shipping;

  // Sticky: pin flush under the navbar. Track its *visual* bottom (rect, not
  // offsetHeight) so the bar follows the nav's slide/hide transform and snaps
  // to 0 with no gap once the nav scrolls away.
  useEffect(() => {
    const el = filtersRef.current;
    const nav = document.querySelector('.nav-container') as HTMLElement | null;
    if (!el || !nav) return;

    let raf = 0;
    let deadline = 0;
    let applied = '';

    const apply = () => {
      const bottom = Math.max(0, Math.round(nav.getBoundingClientRect().bottom));
      const next = `${bottom}px`;
      if (next !== applied) {
        applied = next;
        el.style.top = next;
      }
    };

    const tick = () => {
      raf = 0;
      apply();
      if (performance.now() < deadline) raf = requestAnimationFrame(tick);
    };

    // Keep tracking briefly after the last event so the bar stays glued to the
    // nav through its 0.35s transition even after scrolling stops.
    const schedule = () => {
      deadline = performance.now() + 450;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    apply();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    nav.addEventListener('transitionrun', schedule);
    nav.addEventListener('transitionend', schedule);
    nav.addEventListener('transitioncancel', schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      nav.removeEventListener('transitionrun', schedule);
      nav.removeEventListener('transitionend', schedule);
      nav.removeEventListener('transitioncancel', schedule);
    };
  }, []);

  const handleBack = () => {
    navigate('/');
    setTimeout(() => openCart(), 100);
  };

  return (
    <div className="checkout-page">
      {/* Hero header — same animation as Shop */}
      <header className="shop-hero" ref={heroRef}>
        <motion.div
          className="shop-hero-left"
          style={{ x: titleX, opacity: titleOpacity }}
        >
          <button type="button" className="shop-back-btn" onClick={handleBack} aria-label="Go back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter">
              <path d="M19 12H5M12 19L5 12L12 5" />
            </svg>
          </button>
          <h1 className="shop-hero-title">checkout</h1>
        </motion.div>
        <div className="shop-hero-divider" />
      </header>

      {/* Progress bar — sits where Shop submenu goes */}
      <nav ref={filtersRef} className="shop-sticky-filters" aria-label="Checkout progress">
        <ProgressBar current={step} filtersX={filtersX} filtersBorderScale={filtersBorderScale} trackRef={filtersTrackRef} groupRef={filtersGroupRef} />
      </nav>

      <div className="checkout-grid">
        {/* LEFT COLUMN */}
        <div className="checkout-left">
          {/* Contact Information */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">CONTACT INFORMATION</h2>
            <p className="checkout-section-sub">ENTER YOUR DETAILS TO RECEIVE ORDER UPDATES.</p>
            <button
              type="button"
              onClick={handleBack}
              style={{
                background: 'none', border: 'none', padding: 0, cursor: 'pointer',
                fontFamily: '"Instrument Sans", sans-serif', fontSize: 12, fontWeight: 500,
                letterSpacing: '0.03em', color: '#987000', textDecoration: 'underline',
                textUnderlineOffset: 3, marginBottom: 20, display: 'block',
                transition: 'opacity 0.2s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.7'; }}
              onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
            >
              &larr; Back to my details
            </button>
            <div className="checkout-field-row">
              <Input label="FULL NAME" placeholder="Your full name" required />
              <Input label="EMAIL ADDRESS" placeholder="you@example.com" type="email" required />
            </div>
            <Input label="PHONE NUMBER" placeholder="+91 000 000 0000" type="tel" />
          </section>

          <div className="checkout-divider" />

          {/* Shipping Address */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">SHIPPING ADDRESS</h2>
            <Input label="FULL NAME" placeholder="Recipient name" required />
            <Input label="STREET ADDRESS" placeholder="House number, street, area" required />
            <div className="checkout-field-row">
              <Input label="CITY" placeholder="City" required />
              <Input label="STATE / REGION" placeholder="State" required />
            </div>
            <div className="checkout-field-row">
              <Input label="PINCODE" placeholder="000 000" required />
              <Input label="COUNTRY" placeholder="India" required />
            </div>
          </section>

          <div className="checkout-divider" />

          {/* Delivery Method */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">DELIVERY METHOD</h2>
            <div className="checkout-radio-group">
              <label className={`checkout-radio ${delivery === 'standard' ? 'selected' : ''}`}>
                <input type="radio" name="delivery" checked={delivery === 'standard'} onChange={() => setDelivery('standard')} />
                <span className="checkout-radio-indicator" />
                <div className="checkout-radio-info">
                  <span className="checkout-radio-title">STANDARD DELIVERY</span>
                  <span className="checkout-radio-sub">Delivered in 5–7 business days</span>
                </div>
                <span className="checkout-radio-price">FREE</span>
              </label>
              <label className={`checkout-radio ${delivery === 'express' ? 'selected' : ''}`}>
                <input type="radio" name="delivery" checked={delivery === 'express'} onChange={() => setDelivery('express')} />
                <span className="checkout-radio-indicator" />
                <div className="checkout-radio-info">
                  <span className="checkout-radio-title">EXPRESS DELIVERY</span>
                  <span className="checkout-radio-sub">Delivered in 2–3 business days</span>
                </div>
                <span className="checkout-radio-price">₹15</span>
              </label>
            </div>
          </section>

          <div className="checkout-divider" />

          {/* Payment Method */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">PAYMENT</h2>
            <div className="checkout-payment-tabs">
              {([
                ['card', 'CARD'],
                ['upi', 'UPI'],
                ['netbanking', 'NET BANKING'],
                ['wallet', 'WALLET'],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  className={`checkout-payment-tab ${paymentMethod === key ? 'active' : ''}`}
                  onClick={() => setPaymentMethod(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            {paymentMethod === 'card' && (
              <div className="checkout-card-form">
                <Input label="CARD NUMBER" placeholder="0000 0000 0000 0000" required />
                <Input label="CARDHOLDER NAME" placeholder="Name on card" required />
                <div className="checkout-field-row">
                  <Input label="EXPIRY DATE" placeholder="MM / YY" required />
                  <Input label="CVV" placeholder="•••" type="password" required />
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="checkout-card-form">
                <Input label="UPI ID" placeholder="yourname@upi" required />
              </div>
            )}

            {paymentMethod === 'netbanking' && (
              <div className="checkout-card-form">
                <Input label="BANK NAME" placeholder="Select your bank" required />
              </div>
            )}

            {paymentMethod === 'wallet' && (
              <div className="checkout-card-form">
                <Input label="WALLET PROVIDER" placeholder="Select wallet" required />
              </div>
            )}
          </section>
        </div>

        {/* RIGHT COLUMN — Order Summary */}
        <div className="checkout-right">
          <div className="checkout-summary">
            <h2 className="checkout-section-title">ORDER SUMMARY</h2>

            {items.length === 0 ? (
              <p className="checkout-summary-empty">Your cart is empty.</p>
            ) : (
              <>
                <div className="checkout-summary-items">
                  {items.map((item) => (
                    <div key={item.id} className="checkout-summary-item">
                      <div className="checkout-summary-img">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="checkout-summary-info">
                        <span className="checkout-summary-name">{item.name}</span>
                        <span className="checkout-summary-qty">Qty: {item.quantity}</span>
                      </div>
                      <span className="checkout-summary-price">${item.salePrice * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="checkout-divider" />

                {/* Complimentary sample */}
                <div className="checkout-sample-msg">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                  </svg>
                  <span>EVERY FRAGRANCE INCLUDES A COMPLIMENTARY SAMPLE.</span>
                </div>

                <div className="checkout-divider" />

                {/* Totals */}
                <div className="checkout-totals">
                  <div className="checkout-total-row">
                    <span>SUBTOTAL</span>
                    <span>${subtotal}</span>
                  </div>
                  <div className="checkout-total-row">
                    <span>SHIPPING</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                  </div>
                  <div className="checkout-divider" />
                  <div className="checkout-total-row checkout-total-main">
                    <span>TOTAL</span>
                    <span>${total}</span>
                  </div>
                </div>

                <div className="checkout-divider" />

                {/* CTA */}
                {orderSuccess ? (
                  <div style={{
                    textAlign: 'center',
                    padding: '24px 16px',
                    backgroundColor: '#e8f5e9',
                    borderRadius: 12,
                    marginBottom: 16,
                  }}>
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ marginBottom: 12 }}>
                      <circle cx="24" cy="24" r="24" fill="#987000" />
                      <path d="M15 24L21 30L33 18" stroke="#f4f1ea" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 15, fontWeight: 600, color: '#1a1a1a', margin: 0 }}>
                      Order Placed Successfully!
                    </p>
                    <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, color: '#655e53', marginTop: 8 }}>
                      Thank you for your purchase.
                    </p>
                    <Link to="/account" style={{
                      display: 'inline-block',
                      marginTop: 16,
                      padding: '12px 24px',
                      backgroundColor: '#987000',
                      color: '#f4f1ea',
                      fontFamily: '"Instrument Sans", sans-serif',
                      fontSize: 13,
                      fontWeight: 500,
                      textDecoration: 'none',
                      borderRadius: 64,
                    }}>
                      View Orders
                    </Link>
                  </div>
                ) : (
                  <button type="button" className="checkout-cta" onClick={handleProceed} disabled={orderLoading}>
                    <span>{orderLoading ? 'PLACING ORDER...' : step === 'checkout' ? 'PROCEED TO PAYMENT' : 'PLACE ORDER'}</span>
                    {!orderLoading && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                      </svg>
                    )}
                  </button>
                )}

                {orderError && (
                  <p style={{
                    fontFamily: '"Instrument Sans", sans-serif',
                    fontSize: 13,
                    color: '#c0392b',
                    textAlign: 'center',
                    marginTop: 12,
                  }}>
                    {orderError}
                  </p>
                )}

                {!isLoggedIn() && !orderSuccess && (
                  <p style={{
                    fontFamily: '"Instrument Sans", sans-serif',
                    fontSize: 12,
                    color: '#817767',
                    textAlign: 'center',
                    marginTop: 8,
                  }}>
                    <Link to="/login" style={{ color: '#987000', textDecoration: 'none' }}>Sign in</Link> for order tracking
                  </p>
                )}
              </>
            )}

            <Link to="/shop" className="checkout-continue">← CONTINUE SHOPPING</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
