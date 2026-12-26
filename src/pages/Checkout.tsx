import { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { createOrder, createRazorpaySession, prepareServerCart } from '../services/orders';
import { openRazorpayCheckout, parseOrderPayUrl } from '../services/razorpay';
import { getStoredUser, isLoggedIn } from '../services/auth';
import type { CartItem } from '../types';
import type { WcCart } from '../types/woocommerce';

type Step = 'cart' | 'checkout' | 'payment';

const steps: { key: Step; label: string }[] = [
  { key: 'cart', label: 'CART' },
  { key: 'checkout', label: 'CHECKOUT' },
  { key: 'payment', label: 'PAYMENT' },
];

const ORDER_EMAIL_KEY = 'navcci-order-email';

/**
 * A WooCommerce order that already exists but still needs the Razorpay
 * payment. Kept in memory so a dismissed/failed Razorpay window can be
 * reopened for the same order instead of creating a duplicate order. The
 * summary snapshot keeps the order total visible after the bag is cleared.
 */
interface PendingPayment {
  orderId: number;
  orderKey: string;
  redirectUrl: string;
  items: CartItem[];
  totals: { subtotal: number; shipping: number; total: number };
}

// India states/UTs in the exact ISO codes WooCommerce validates against. The
// checkout used to post free text, so spellings like "New Delhi" or
// "Jammu & Kashmir" failed server-side with a generic
// "Invalid parameter(s): billing_address, shipping_address" error.
const INDIAN_STATES: { code: string; name: string }[] = [
  { code: 'AN', name: 'Andaman and Nicobar Islands' },
  { code: 'AP', name: 'Andhra Pradesh' },
  { code: 'AR', name: 'Arunachal Pradesh' },
  { code: 'AS', name: 'Assam' },
  { code: 'BR', name: 'Bihar' },
  { code: 'CH', name: 'Chandigarh' },
  { code: 'CT', name: 'Chhattisgarh' },
  { code: 'DD', name: 'Daman and Diu' },
  { code: 'DH', name: 'Dadra and Nagar Haveli and Daman and Diu' },
  { code: 'DL', name: 'Delhi' },
  { code: 'DN', name: 'Dadra and Nagar Haveli' },
  { code: 'GA', name: 'Goa' },
  { code: 'GJ', name: 'Gujarat' },
  { code: 'HP', name: 'Himachal Pradesh' },
  { code: 'HR', name: 'Haryana' },
  { code: 'JH', name: 'Jharkhand' },
  { code: 'JK', name: 'Jammu and Kashmir' },
  { code: 'KA', name: 'Karnataka' },
  { code: 'KL', name: 'Kerala' },
  { code: 'LA', name: 'Ladakh' },
  { code: 'LD', name: 'Lakshadweep' },
  { code: 'MH', name: 'Maharashtra' },
  { code: 'ML', name: 'Meghalaya' },
  { code: 'MN', name: 'Manipur' },
  { code: 'MP', name: 'Madhya Pradesh' },
  { code: 'MZ', name: 'Mizoram' },
  { code: 'NL', name: 'Nagaland' },
  { code: 'OD', name: 'Odisha' },
  { code: 'PB', name: 'Punjab' },
  { code: 'PY', name: 'Puducherry' },
  { code: 'RJ', name: 'Rajasthan' },
  { code: 'SK', name: 'Sikkim' },
  { code: 'TS', name: 'Telangana' },
  { code: 'TN', name: 'Tamil Nadu' },
  { code: 'TR', name: 'Tripura' },
  { code: 'UP', name: 'Uttar Pradesh' },
  { code: 'UK', name: 'Uttarakhand' },
  { code: 'WB', name: 'West Bengal' },
];

interface CheckoutFormState {
  fullName: string;
  email: string;
  phone: string;
  shipName: string;
  street: string;
  city: string;
  state: string;
  pincode: string;
}

function money(amount: number): string {
  return `₹${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}

function splitName(full: string): { first_name: string; last_name: string } {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first_name: '', last_name: '' };
  if (parts.length === 1) return { first_name: parts[0], last_name: '' };
  return { first_name: parts[0], last_name: parts.slice(1).join(' ') };
}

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

function Input({ label, placeholder, type = 'text', required = false, colSpan = 1, value, onChange, name, autoComplete, inputMode }: {
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
  colSpan?: number;
  value: string;
  onChange: (value: string) => void;
  name: string;
  autoComplete?: string;
  inputMode?: 'text' | 'tel' | 'email' | 'numeric';
}) {
  return (
    <div className={`checkout-field ${colSpan === 2 ? 'checkout-field--full' : ''}`}>
      <label className="checkout-label" htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="checkout-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
      />
    </div>
  );
}

export function Checkout() {
  const { items, totalPrice, clearCart, openCart } = useCart();
  const [step, setStep] = useState<Step>('checkout');
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [paymentNotice, setPaymentNotice] = useState<string | null>(null);
  const [pendingPayment, setPendingPayment] = useState<PendingPayment | null>(null);
  const [serverCart, setServerCart] = useState<WcCart | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [form, setForm] = useState<CheckoutFormState>(() => {
    const user = getStoredUser();
    const name = user?.name || '';
    return {
      fullName: name,
      email: user?.email || '',
      phone: '',
      shipName: name,
      street: '',
      city: '',
      state: '',
      pincode: '',
    };
  });
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);
  const filtersRef = useRef<HTMLElement>(null);
  const filtersTrackRef = useRef<HTMLDivElement>(null);
  const filtersGroupRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const setField = (key: keyof CheckoutFormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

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

  // Rebuild the WooCommerce cart from the local bag so totals/stock come from
  // the server. Runs once on mount and again whenever the bag changes.
  useEffect(() => {
    if (items.length === 0) {
      setServerCart(null);
      setSyncError(null);
      return;
    }
    let cancelled = false;
    setSyncError(null);
    prepareServerCart(items.map((item) => ({ id: item.id, quantity: item.quantity })))
      .then((cart) => {
        if (!cancelled) setServerCart(cart);
      })
      .catch((err) => {
        if (!cancelled) {
          setServerCart(null);
          setSyncError(err instanceof Error ? err.message : 'Unable to prepare your bag. Please try again.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [items]);

  const divisor = 10 ** (serverCart?.totals.currency_minor_unit ?? 2);
  const liveSubtotal = serverCart ? Number(serverCart.totals.total_items) / divisor : totalPrice;
  const liveShipping = serverCart ? Number(serverCart.totals.total_shipping) / divisor : 0;
  const liveTotal = serverCart ? Number(serverCart.totals.total_price) / divisor : liveSubtotal;

  // Once an order exists and is waiting for payment, show its snapshot (the
  // local bag is cleared so the purchased items don't linger in the cart).
  const displayItems = pendingPayment ? pendingPayment.items : items;
  const subtotal = pendingPayment ? pendingPayment.totals.subtotal : liveSubtotal;
  const shipping = pendingPayment ? pendingPayment.totals.shipping : liveShipping;
  const total = pendingPayment ? pendingPayment.totals.total : liveTotal;

  const validate = (): string | null => {
    if (!form.fullName.trim()) return 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return 'Please enter a valid email address.';
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) return 'Please enter a valid phone number.';
    if (!form.shipName.trim()) return 'Please enter the recipient name.';
    if (!form.street.trim()) return 'Please enter the street address.';
    if (!form.city.trim()) return 'Please enter your city.';
    if (!INDIAN_STATES.some((s) => s.code === form.state)) return 'Please select your state.';
    if (!/^[1-9]\d{5}$/.test(form.pincode.trim())) return 'Please enter a valid 6-digit PIN code.';
    return null;
  };

  /**
   * Open Razorpay for a pending order. The storefront asks WordPress for the
   * public Checkout.js options and opens Razorpay's window right here on
   * navcci.com; WooCommerce's order-pay page is only used as a fallback when
   * the direct hand-off cannot start.
   */
  const launchRazorpay = async (pending: PendingPayment): Promise<void> => {
    let session;
    try {
      session = await createRazorpaySession(pending.orderId, pending.orderKey);
    } catch {
      // The session endpoint could not prepare Razorpay (plugin/API issue).
      // Fall back to WooCommerce's order-pay page, which runs the same plugin.
      window.location.assign(pending.redirectUrl);
      return;
    }

    if (session.already_paid && session.order_received_url) {
      window.location.assign(session.order_received_url);
      return;
    }

    try {
      await openRazorpayCheckout(session, {
        onDismiss: () => {
          setOrderLoading(false);
          setPaymentNotice('The payment window was closed before payment was completed. Your order is saved. Click "Pay now" to try again.');
        },
        onFailure: (message) => {
          setOrderLoading(false);
          setPaymentNotice(`${message} Your order is saved. Click "Pay now" to try again.`);
        },
      });
    } catch {
      // Checkout.js could not be loaded (offline/blocked): let the WooCommerce
      // order-pay page try instead of leaving the customer stuck.
      window.location.assign(pending.redirectUrl);
    }
  };

  const handleProceed = async () => {
    if (orderLoading) return;

    const problem = validate();
    if (problem) {
      setOrderError(problem);
      return;
    }
    setOrderError(null);

    if (step === 'checkout') {
      setStep('payment');
      return;
    }

    // An unpaid order already exists (Razorpay window was dismissed or a
    // payment failed): reopen Razorpay for that same order.
    if (pendingPayment) {
      setOrderLoading(true);
      setPaymentNotice(null);
      try {
        await launchRazorpay(pendingPayment);
      } catch (err) {
        setOrderError(err instanceof Error ? err.message : 'Unable to open Razorpay. Please try again.');
      } finally {
        setOrderLoading(false);
      }
      return;
    }

    setOrderLoading(true);
    try {
      const cartItems = items.map((item) => ({ id: item.id, quantity: item.quantity }));
      if (cartItems.length === 0) {
        throw new Error('Your bag is empty.');
      }

      // Sync the bag, then let WooCommerce validate stock/prices and create the
      // pending order. Payment is completed on Razorpay's secure page.
      const syncedCart = await prepareServerCart(cartItems);

      const billingName = splitName(form.fullName);
      const shippingName = splitName(form.shipName);
      const baseAddress = {
        address_1: form.street.trim(),
        address_2: '',
        city: form.city.trim(),
        state: form.state.trim(),
        postcode: form.pincode.trim(),
        country: 'IN',
      };

      const order = await createOrder({
        billing_address: {
          ...billingName,
          ...baseAddress,
          email: form.email.trim(),
          phone: form.phone.trim(),
        },
        shipping_address: {
          ...shippingName,
          ...baseAddress,
          phone: form.phone.trim(),
        },
        payment_method: 'razorpay',
      });

      const redirectUrl = order.payment_result?.redirect_url;
      if (redirectUrl) {
        try {
          sessionStorage.setItem(ORDER_EMAIL_KEY, form.email.trim());
        } catch {
          // sessionStorage unavailable - guests may need to sign in to see the order
        }

        const orderPay = parseOrderPayUrl(redirectUrl);
        if (!orderPay) {
          clearCart();
          window.location.assign(redirectUrl);
          return;
        }

        const syncedDivisor = 10 ** (syncedCart.totals.currency_minor_unit ?? 2);
        const pending: PendingPayment = {
          orderId: orderPay.orderId,
          orderKey: orderPay.orderKey,
          redirectUrl,
          items: items.map((item) => ({ ...item })),
          totals: {
            subtotal: Number(syncedCart.totals.total_items) / syncedDivisor,
            shipping: Number(syncedCart.totals.total_shipping) / syncedDivisor,
            total: Number(syncedCart.totals.total_price) / syncedDivisor,
          },
        };
        clearCart();
        setPendingPayment(pending);
        await launchRazorpay(pending);
        return;
      }

      // No payment step required (e.g. zero-total order).
      setOrderSuccess(true);
      clearCart();
    } catch (err) {
      setOrderError(err instanceof Error ? err.message : 'Failed to place order. Please try again.');
    } finally {
      setOrderLoading(false);
    }
  };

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
    // nav through the 0.35s transition even after scrolling stops.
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
              onClick={() => (step === 'payment' ? setStep('checkout') : handleBack())}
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
              <Input name="fullName" label="FULL NAME" placeholder="Your full name" required
                value={form.fullName} onChange={setField('fullName')} autoComplete="name" />
              <Input name="email" label="EMAIL ADDRESS" placeholder="you@example.com" type="email" required
                value={form.email} onChange={setField('email')} autoComplete="email" inputMode="email" />
            </div>
            <Input name="phone" label="PHONE NUMBER" placeholder="+91 000 000 0000" type="tel" required
              value={form.phone} onChange={setField('phone')} autoComplete="tel" inputMode="tel" />
          </section>

          <div className="checkout-divider" />

          {/* Shipping Address */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">SHIPPING ADDRESS</h2>
            <Input name="shipName" label="FULL NAME" placeholder="Recipient name" required
              value={form.shipName} onChange={setField('shipName')} autoComplete="shipping name" />
            <Input name="street" label="STREET ADDRESS" placeholder="House number, street, area" required
              value={form.street} onChange={setField('street')} autoComplete="street-address" />
            <div className="checkout-field-row">
              <Input name="city" label="CITY" placeholder="City" required
                value={form.city} onChange={setField('city')} autoComplete="address-level2" />
              <div className="checkout-field">
                <label className="checkout-label" htmlFor="state">STATE / REGION</label>
                <select
                  id="state"
                  name="state"
                  className="checkout-input checkout-select"
                  value={form.state}
                  onChange={(e) => setField('state')(e.target.value)}
                  autoComplete="address-level1"
                  required
                >
                  <option value="" disabled>Select state</option>
                  {INDIAN_STATES.map((s) => (
                    <option key={s.code} value={s.code}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="checkout-field-row">
              <Input name="pincode" label="PINCODE" placeholder="6-digit PIN code" required
                value={form.pincode}
                onChange={(value) => setField('pincode')(value.replace(/\D/g, '').slice(0, 6))}
                autoComplete="postal-code" inputMode="numeric" />
              <div className="checkout-field">
                <label className="checkout-label" htmlFor="country">COUNTRY</label>
                <select id="country" name="country" className="checkout-input" defaultValue="IN">
                  <option value="IN">India</option>
                </select>
              </div>
            </div>
          </section>

          <div className="checkout-divider" />

          {/* Delivery Method */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">DELIVERY METHOD</h2>
            <div className="checkout-radio-group">
              <label className="checkout-radio selected">
                <input type="radio" name="delivery" checked readOnly />
                <span className="checkout-radio-indicator" />
                <div className="checkout-radio-info">
                  <span className="checkout-radio-title">STANDARD DELIVERY</span>
                  <span className="checkout-radio-sub">Delivered in 5–7 business days</span>
                </div>
                <span className="checkout-radio-price">{shipping > 0 ? money(shipping) : 'FREE'}</span>
              </label>
            </div>
          </section>

          <div className="checkout-divider" />

          {/* Payment Method — card details are collected on Razorpay's PCI-compliant page, never here */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">PAYMENT</h2>
            <p className="checkout-section-sub">PAYMENTS ARE PROCESSED SECURELY BY RAZORPAY.</p>
            <div className="checkout-radio-group">
              <label className="checkout-radio selected">
                <input type="radio" name="payment" checked readOnly />
                <span className="checkout-radio-indicator" />
                <div className="checkout-radio-info">
                  <span className="checkout-radio-title">UPI, CARDS, NET BANKING &amp; WALLETS</span>
                  <span className="checkout-radio-sub">You'll be redirected to Razorpay's secure payment page to complete your purchase.</span>
                </div>
                <span className="checkout-radio-price">RAZORPAY</span>
              </label>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN — Order Summary */}
        <div className="checkout-right">
          <div className="checkout-summary">
            <h2 className="checkout-section-title">ORDER SUMMARY</h2>

            {displayItems.length === 0 ? (
              <p className="checkout-summary-empty">Your cart is empty.</p>
            ) : (
              <>
                <div className="checkout-summary-items">
                  {displayItems.map((item) => (
                    <div key={item.id} className="checkout-summary-item">
                      <div className="checkout-summary-img">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="checkout-summary-info">
                        <span className="checkout-summary-name">{item.name}</span>
                        <span className="checkout-summary-qty">Qty: {item.quantity}</span>
                      </div>
                      <span className="checkout-summary-price">{money(item.salePrice * item.quantity)}</span>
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
                    <span>{money(subtotal)}</span>
                  </div>
                  <div className="checkout-total-row">
                    <span>SHIPPING</span>
                    <span>{shipping === 0 ? 'FREE' : money(shipping)}</span>
                  </div>
                  <div className="checkout-divider" />
                  <div className="checkout-total-row checkout-total-main">
                    <span>TOTAL</span>
                    <span>{money(total)}</span>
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
                    <span>
                      {orderLoading
                        ? 'PLACING ORDER...'
                        : step === 'checkout'
                          ? 'PROCEED TO PAYMENT'
                          : pendingPayment
                            ? 'PAY NOW'
                            : 'PLACE ORDER'}
                    </span>
                    {!orderLoading && (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                      </svg>
                    )}
                  </button>
                )}

                {paymentNotice && (
                  <p
                    role="status"
                    style={{
                      fontFamily: '"Instrument Sans", sans-serif',
                      fontSize: 13,
                      color: '#655e53',
                      textAlign: 'center',
                      marginTop: 12,
                      lineHeight: 1.5,
                    }}
                  >
                    {paymentNotice}
                  </p>
                )}

                {(orderError || syncError) && (
                  <p style={{
                    fontFamily: '"Instrument Sans", sans-serif',
                    fontSize: 13,
                    color: '#c0392b',
                    textAlign: 'center',
                    marginTop: 12,
                  }}>
                    {orderError || syncError}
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
