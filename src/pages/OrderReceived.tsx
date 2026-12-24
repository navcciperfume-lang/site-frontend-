import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { fetchStoreOrder } from '../services/orders';
import { isLoggedIn } from '../services/auth';
import { fixImageUrl } from '../services/products';
import type { WcStoreOrder } from '../types/woocommerce';
import { SEO } from '../components/ui/SEO';

const STATUS_LABELS: Record<string, string> = {
  pending: 'Awaiting payment',
  processing: 'Processing',
  'on-hold': 'On hold',
  completed: 'Completed',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
  failed: 'Failed',
};

function formatMinor(amount: string, minorUnit: number): string {
  const value = Number(amount) / 10 ** minorUnit;
  if (!Number.isFinite(value)) return '₹0';
  return `₹${value.toLocaleString('en-IN', {
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

const cardStyle: React.CSSProperties = {
  backgroundColor: '#fff',
  border: '1px solid rgba(23,23,19,0.08)',
  borderRadius: 16,
  padding: 'clamp(24px, 4vw, 40px)',
};

const mutedText: React.CSSProperties = {
  fontFamily: '"Instrument Sans", sans-serif',
  fontSize: 13,
  color: '#655e53',
  lineHeight: 1.6,
};

const pillLink = (filled: boolean): React.CSSProperties => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: 46,
  padding: '0 28px',
  borderRadius: 64,
  border: '1px solid #987000',
  backgroundColor: filled ? '#987000' : 'transparent',
  color: filled ? '#f4f1ea' : '#987000',
  fontFamily: '"Instrument Sans", sans-serif',
  fontSize: 12,
  fontWeight: 600,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  textDecoration: 'none',
});

export function OrderReceived() {
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();
  const [order, setOrder] = useState<WcStoreOrder | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const orderId = searchParams.get('order') || '';
  const orderKey = searchParams.get('key') || '';

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  useEffect(() => {
    const id = Number(orderId);
    if (!Number.isInteger(id) || id <= 0 || !orderKey) {
      setLoading(false);
      setError('We could not find this order.');
      return;
    }

    let cancelled = false;
    let email = '';
    try {
      email = sessionStorage.getItem('navcci-order-email') || '';
    } catch {
      // storage unavailable
    }

    setLoading(true);
    setError(null);
    fetchStoreOrder(id, orderKey, email || undefined)
      .then((data) => {
        if (cancelled) return;
        setOrder(data);
        try {
          sessionStorage.removeItem('navcci-order-email');
        } catch {
          // ignore
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setOrder(null);
          setError(err instanceof Error ? err.message : 'Unable to load your order.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [orderId, orderKey, refreshKey]);

  const minorUnit = order?.totals.currency_minor_unit ?? 2;
  const status = order?.status || '';
  const statusLabel = STATUS_LABELS[status] || status;
  const isPaid = order ? ['processing', 'completed', 'on-hold'].includes(order.status) : false;

  return (
    <div className="checkout-page" style={{ minHeight: '100vh' }}>
      <SEO title="Order Received" />
      <header className="shop-hero">
        <div className="shop-hero-left">
          <Link to="/" className="shop-back-btn" aria-label="Back to home">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="butt" strokeLinejoin="miter">
              <path d="M19 12H5M12 19L5 12L12 5" />
            </svg>
          </Link>
          <h1 className="shop-hero-title">order received</h1>
        </div>
        <div className="shop-hero-divider" />
      </header>

      <main style={{ maxWidth: 760, margin: '0 auto', padding: 'clamp(24px, 5vw, 56px) 20px 80px' }}>
        {loading && !order ? (
          <div style={{ ...cardStyle, textAlign: 'center' }}>
            <p style={mutedText}>Loading your order…</p>
          </div>
        ) : error ? (
          <div style={{ ...cardStyle, textAlign: 'center' }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ marginBottom: 12 }}>
              <circle cx="24" cy="24" r="24" fill="#987000" />
              <path d="M15 24L21 30L33 18" stroke="#f4f1ea" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 32, margin: '0 0 8px', color: '#1a1a1a' }}>
              Thank you for your order
            </h2>
            <p style={{ ...mutedText, maxWidth: 480, margin: '0 auto 24px' }}>
              Your order was placed successfully. If you completed payment, a confirmation will be sent to your email.
              To view the full details, sign in to your account.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to={isLoggedIn() ? '/account' : '/login'} style={pillLink(true)}>
                {isLoggedIn() ? 'View my orders' : 'Sign in'}
              </Link>
              <Link to="/shop" style={pillLink(false)}>Continue shopping</Link>
            </div>
          </div>
        ) : order ? (
          <div style={cardStyle}>
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style={{ marginBottom: 12 }}>
                <circle cx="24" cy="24" r="24" fill="#987000" />
                <path d="M15 24L21 30L33 18" stroke="#f4f1ea" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h2 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 34, margin: '0 0 6px', color: '#1a1a1a' }}>
                {isPaid ? 'Thank you for your order' : 'Your order has been placed'}
              </h2>
              <p style={{ ...mutedText, margin: 0 }}>
                Order <strong>#{order.id}</strong> · <span>{statusLabel}</span>
              </p>
            </div>

            {status === 'pending' && (
              <div style={{
                backgroundColor: '#fbf6e9',
                border: '1px solid rgba(152,112,0,0.25)',
                borderRadius: 10,
                padding: '14px 16px',
                marginBottom: 24,
                textAlign: 'center',
              }}>
                <p style={{ ...mutedText, margin: 0 }}>
                  We're waiting for the payment confirmation from Razorpay. This usually takes a few seconds.
                </p>
                <button
                  type="button"
                  onClick={() => setRefreshKey((k) => k + 1)}
                  style={{
                    marginTop: 10,
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    fontFamily: '"Instrument Sans", sans-serif',
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: '#987000',
                    textDecoration: 'underline',
                    textUnderlineOffset: 3,
                  }}
                >
                  Refresh status
                </button>
              </div>
            )}

            <h3 style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', color: '#655e53', margin: '0 0 12px' }}>
              ORDER DETAILS
            </h3>
            <div>
              {order.items.map((item) => {
                const unit = item.totals?.currency_minor_unit ?? minorUnit;
                const image = item.images && item.images[0] ? fixImageUrl(item.images[0].src) : '';
                return (
                  <div key={item.key} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: '12px 0',
                    borderBottom: '1px solid rgba(23,23,19,0.06)',
                  }}>
                    <div style={{
                      width: 52,
                      height: 64,
                      borderRadius: 6,
                      overflow: 'hidden',
                      backgroundColor: '#f4f1ea',
                      flexShrink: 0,
                    }}>
                      {image && <img src={image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, fontWeight: 600, color: '#1a1a1a', margin: 0 }}>
                        {item.name}
                      </p>
                      <p style={{ ...mutedText, fontSize: 12, margin: '2px 0 0' }}>Qty: {item.quantity}</p>
                    </div>
                    <span style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 13, fontWeight: 600, color: '#1a1a1a' }}>
                      {formatMinor(item.totals?.line_total ?? '0', unit)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', ...mutedText, marginBottom: 6 }}>
                <span>Subtotal</span>
                <span>{formatMinor(order.totals.total_items, minorUnit)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', ...mutedText, marginBottom: 6 }}>
                <span>Shipping</span>
                <span>{Number(order.totals.total_shipping) === 0 ? 'FREE' : formatMinor(order.totals.total_shipping, minorUnit)}</span>
              </div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 15,
                fontWeight: 600,
                color: '#1a1a1a',
                borderTop: '1px solid rgba(23,23,19,0.12)',
                paddingTop: 12,
                marginTop: 10,
              }}>
                <span>Total</span>
                <span>{formatMinor(order.totals.total_price, minorUnit)}</span>
              </div>
            </div>

            {order.shipping_address && (
              <div style={{ marginTop: 28 }}>
                <h3 style={{ fontFamily: '"Instrument Sans", sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', color: '#655e53', margin: '0 0 8px' }}>
                  SHIPPING TO
                </h3>
                <p style={{ ...mutedText, margin: 0 }}>
                  {[order.shipping_address.first_name, order.shipping_address.last_name].filter(Boolean).join(' ')}<br />
                  {order.shipping_address.address_1}<br />
                  {order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.postcode}
                </p>
              </div>
            )}

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 32 }}>
              <Link to={isLoggedIn() ? '/account' : '/login'} style={pillLink(true)}>
                {isLoggedIn() ? 'View my orders' : 'Sign in to track orders'}
              </Link>
              <Link to="/shop" style={pillLink(false)}>Continue shopping</Link>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
