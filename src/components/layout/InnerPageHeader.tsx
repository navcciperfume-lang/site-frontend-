import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface InnerPageHeaderProps {
  title: string;
  backTo?: string;
}

export function InnerPageHeader({ title, backTo = '/' }: InnerPageHeaderProps) {
  const navigate = useNavigate();

  return (
    <>
      {/* Desktop header */}
      <header className="inner-page-header">
        <div className="inner-page-header-row">
          <button
            type="button"
            className="inner-page-back-btn"
            onClick={() => navigate(backTo)}
            aria-label="Go back"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" className="inner-page-back-icon">
              <path d="M19 12H5M12 19L5 12L12 5" />
            </svg>
          </button>
          <h1 className="inner-page-title">{title}</h1>
        </div>
        <div className="inner-page-divider" />
      </header>

      {/* Mobile header */}
      <header className="inner-page-header-mobile">
        <div className="inner-page-mobile-row">
          <button
            type="button"
            className="inner-page-mobile-back"
            onClick={() => navigate(backTo)}
            aria-label="Go back"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" className="inner-page-mobile-back-icon">
              <path d="M19 12H5M12 19L5 12L12 5" />
            </svg>
          </button>
          <h1 className="inner-page-mobile-title">{title}</h1>
          {/* Invisible spacer to keep title centered */}
          <div className="inner-page-mobile-spacer" />
        </div>
        <div className="inner-page-divider" />
      </header>

      <style>{`
        /* === Desktop === */
        .inner-page-header {
          display: block;
          padding: 80px 32px 0;
          width: 100%;
          max-width: 1280px;
          margin: 0 auto;
          box-sizing: border-box;
        }
        .inner-page-header-row {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 40px;
        }
        .inner-page-back-btn {
          background: none;
          border: none;
          padding: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(23, 23, 19, 0.25);
          transition: color 0.3s ease, transform 0.3s ease;
          flex-shrink: 0;
        }
        .inner-page-back-btn:hover {
          color: rgba(23, 23, 19, 0.6);
          transform: translateX(-3px);
        }
        .inner-page-back-icon {
          width: 32px;
          height: 32px;
        }
        .inner-page-title {
          font-family: "Instrument Serif", serif;
          font-size: clamp(48px, 6vw, 72px);
          font-weight: 400;
          line-height: 1em;
          color: rgba(23, 23, 19, 0.15);
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 0.02em;
        }
        .inner-page-divider {
          width: 100%;
          height: 1px;
          background-color: rgba(23, 23, 19, 0.1);
        }

        /* === Mobile === */
        .inner-page-header-mobile {
          display: none;
          padding: 16px 16px 0;
          width: 100%;
          box-sizing: border-box;
        }
        .inner-page-mobile-row {
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          margin-bottom: 20px;
        }
        .inner-page-mobile-back {
          background: none;
          border: none;
          padding: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(23, 23, 19, 0.4);
          position: absolute;
          left: 0;
          transition: color 0.3s ease;
          -webkit-tap-highlight-color: transparent;
        }
        .inner-page-mobile-back:active {
          color: rgba(23, 23, 19, 0.7);
        }
        .inner-page-mobile-back-icon {
          width: 20px;
          height: 20px;
        }
        .inner-page-mobile-title {
          font-family: "Instrument Serif", serif;
          font-size: 28px;
          font-weight: 400;
          line-height: 1em;
          color: #1a1a1a;
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          text-align: center;
        }
        .inner-page-mobile-spacer {
          width: 44px;
          flex-shrink: 0;
        }

        /* === Responsive === */
        @media (max-width: 809.98px) {
          .inner-page-header {
            display: none;
          }
          .inner-page-header-mobile {
            display: block;
          }
        }
      `}</style>
    </>
  );
}
