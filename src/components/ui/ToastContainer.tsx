import { useToast } from '../../context/ToastContext';
import { useCart } from '../../context/CartContext';

const SuccessIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
    <path d="M5 13l4 4L19 7" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ErrorIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="10" stroke="#f87171" strokeWidth="2" />
    <path d="M15 9l-6 6M9 9l6 6" stroke="#f87171" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const InfoIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="10" stroke="#60a5fa" strokeWidth="2" />
    <path d="M12 16v-4M12 8h.01" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const CartIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M3 6h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function ToastContainer() {
  const { toasts, removeToast } = useToast();
  const { openCart } = useCart();

  if (toasts.length === 0) return null;

  const iconFor = (type: string) => {
    if (type === 'success') return <SuccessIcon />;
    if (type === 'error') return <ErrorIcon />;
    return <InfoIcon />;
  };

  return (
    <>
      <div
        className="toast-container"
        aria-live="polite"
        aria-label="Notifications"
      >
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`toast-item${toast.exiting ? ' toast-item--exit' : ''}${toast.type === 'error' ? ' toast-item--error' : ''}`}
            role="alert"
            style={{ cursor: 'default' }}
          >
            {toast.image && (
              <img
                className="toast-img"
                src={toast.image}
                alt=""
                draggable={false}
              />
            )}
            {!toast.image && iconFor(toast.type)}
            <span className="toast-msg">{toast.message}</span>
            {toast.showCartAction && (
              <button
                type="button"
                className="toast-cart-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  removeToast(toast.id);
                  openCart();
                }}
              >
                <CartIcon />
                VIEW CART
              </button>
            )}
          </div>
        ))}
      </div>
      <style>{`
        .toast-container {
          position: fixed;
          z-index: 10000;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          bottom: 24px;
          left: 50%;
          transform: translateX(-50%);
        }
        .toast-item {
          background-color: #1a1a1a;
          color: #fff;
          padding: 10px 10px 10px 16px;
          font-family: "Instrument Sans", sans-serif;
          font-size: 13px;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.2);
          white-space: nowrap;
          animation: toast-in 0.3s ease forwards;
          transition: opacity 0.3s ease, transform 0.3s ease;
          overflow: hidden;
          text-overflow: ellipsis;
          border-radius: 100px;
          max-width: 90vw;
        }
        .toast-item--exit {
          opacity: 0;
          transform: translateY(8px);
        }
        .toast-item--error {
          background-color: #7a1f1f;
          border: 1px solid rgba(248, 113, 113, 0.45);
        }
        .toast-img {
          width: 36px;
          height: 36px;
          object-fit: cover;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .toast-msg {
          line-height: 1.3;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .toast-cart-btn {
          display: flex;
          align-items: center;
          gap: 5px;
          background: rgba(255,255,255,0.15);
          border: none;
          color: #fff;
          font-family: "Instrument Sans", sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 6px 12px;
          border-radius: 100px;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background 0.2s ease;
        }
        .toast-cart-btn:hover {
          background: rgba(255,255,255,0.25);
        }
        @keyframes toast-in {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
