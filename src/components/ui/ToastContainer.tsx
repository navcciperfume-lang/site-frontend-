import { useToast } from '../../context/ToastContext';

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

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
            className="toast-item"
            role="alert"
          >
            {toast.image && (
              <img
                className="toast-img"
                src={toast.image}
                alt=""
                draggable={false}
              />
            )}
            <span className="toast-msg">{toast.message}</span>
          </div>
        ))}
      </div>
      <style>{`
        .toast-container {
          position: fixed;
          z-index: 10000;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        @media (min-width: 1201px) {
          .toast-container {
            bottom: 16px;
            left: 16px;
          }
        }
        @media (max-width: 1200px) {
          .toast-container {
            bottom: 16px;
            left: 16px;
            right: 16px;
          }
        }
        .toast-item {
          background-color: #171713;
          color: #fff;
          padding: 12px 16px;
          font-family: "Instrument Sans", sans-serif;
          font-size: 13px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
          white-space: nowrap;
          animation: toast-in 0.3s ease forwards;
        }
        @media (min-width: 1201px) {
          .toast-img {
            width: 48px;
            height: 48px;
            object-fit: cover;
            border-radius: 4px;
            flex-shrink: 0;
          }
        }
        @media (max-width: 1200px) {
          .toast-img {
            width: 40px;
            height: 40px;
            object-fit: cover;
            border-radius: 4px;
            flex-shrink: 0;
          }
        }
        .toast-msg {
          line-height: 1.3;
        }
        @keyframes toast-in {
          from {
            opacity: 0;
            transform: translateY(8px);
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
