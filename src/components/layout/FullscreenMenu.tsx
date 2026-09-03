import { useEffect, useState, useRef, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LogoSVG } from './Navbar';

interface FullscreenMenuProps {
  open: boolean;
  onClose: () => void;
}

const OVERLAY_EASE = [0.22, 0.61, 0.36, 1] as const;
const STAGGER_DELAY = 0.04;

const CATEGORIES = [
  { label: 'FOR HIM', param: 'FOR HIM' },
  { label: 'FOR HER', param: 'FOR HER' },
  { label: 'UNISEX', param: 'UNISEX' },
];

export function FullscreenMenu({ open, onClose }: FullscreenMenuProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [shopHovered, setShopHovered] = useState(false);
  const [shopTapped, setShopTapped] = useState(false);
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);
  const shopAreaRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setShopHovered(false);
      setShopTapped(false);
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Close menu on browser back button
  useEffect(() => {
    if (!open) return;
    const handlePopState = () => onClose();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [open, onClose]);

  const handleShopEnter = useCallback(() => {
    clearTimeout(closeTimeoutRef.current);
    setShopHovered(true);
  }, []);

  const handleShopLeave = useCallback(() => {
    closeTimeoutRef.current = setTimeout(() => {
      setShopHovered(false);
    }, 500);
  }, []);

  const handleSubmenuEnter = useCallback(() => {
    clearTimeout(closeTimeoutRef.current);
  }, []);

  const handleSubmenuLeave = useCallback(() => {
    closeTimeoutRef.current = setTimeout(() => {
      setShopHovered(false);
    }, 500);
  }, []);

  const handleCategoryClick = (param: string) => {
    onClose();
    navigate(`/shop?category=${encodeURIComponent(param)}`);
  };

  const handleShopTap = () => {
    setShopTapped((prev) => !prev);
  };

  const isSubmenuOpen = shopHovered || shopTapped;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fs-menu"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.6, ease: OVERLAY_EASE }}
        >
          {/* Top bar */}
          <div className="fs-menu-top">
            <Link to="/" onClick={onClose} className="fs-menu-logo">
              <div className="fs-menu-logo-svg">
                <LogoSVG />
              </div>
              <span className="fs-menu-logo-text">NAVCCI</span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="fs-menu-close"
              aria-label="Close menu"
            >
              <svg viewBox="0 0 24 24" style={{ width: 28, height: 28 }}>
                <path d="M 6 6 L 18 18 M 18 6 L 6 18" fill="transparent" strokeLinecap="butt" strokeLinejoin="miter" strokeWidth="2" stroke="#fafafa" />
              </svg>
            </button>
          </div>

          {/* Main navigation */}
          <nav className="fs-menu-nav">
            {/* HOME */}
            <motion.div
              className="fs-menu-link-wrap"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: OVERLAY_EASE, delay: 0.15 }}
            >
              <Link to="/" onClick={onClose} className="fs-menu-link">
                <span className={`fs-menu-link-text${pathname === '/' ? ' fs-link-active' : ''}`}>HOME</span>
                <span className="fs-menu-link-num">01</span>
              </Link>
            </motion.div>

            {/* SHOP — mega-menu trigger */}
            <div
              ref={shopAreaRef}
              className="fs-menu-link-wrap fs-shop-area"
              onMouseEnter={handleShopEnter}
              onMouseLeave={handleShopLeave}
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, ease: OVERLAY_EASE, delay: 0.15 + STAGGER_DELAY }}
                className="fs-shop-row"
              >
                {/* Desktop: SHOP as link to all fragrances */}
                <Link
                  to="/shop"
                  onClick={onClose}
                  className="fs-menu-link fs-shop-link-desktop"
                >
                  <span className={`fs-menu-link-text ${isSubmenuOpen ? 'fs-link-active' : ''}`}>SHOP</span>
                  <span className="fs-menu-link-num">02</span>
                </Link>
                {/* Mobile: tap trigger */}
                <button
                  type="button"
                  className="fs-menu-link fs-shop-link-mobile"
                  onClick={handleShopTap}
                >
                  <span className={`fs-menu-link-text ${shopTapped ? 'fs-link-active' : ''}`}>SHOP</span>
                  <span className="fs-menu-link-num">02</span>
                </button>
              </motion.div>

              {/* Desktop categories — below SHOP (always rendered, visibility controlled by opacity) */}
              <AnimatePresence mode="popLayout">
                {isSubmenuOpen && (
                  <motion.div
                    className="fs-shop-submenu"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: OVERLAY_EASE }}
                    onMouseEnter={handleSubmenuEnter}
                    onMouseLeave={handleSubmenuLeave}
                  >
                    {CATEGORIES.map((cat, ci) => (
                      <motion.button
                        key={cat.param}
                        type="button"
                        className={`fs-shop-cat ${hoveredCat === cat.param ? 'fs-shop-cat-active' : ''}`}
                        onMouseEnter={() => setHoveredCat(cat.param)}
                        onMouseLeave={() => setHoveredCat(null)}
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleCategoryClick(cat.param); }}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, ease: OVERLAY_EASE, delay: ci * 0.04 }}
                      >
                        {cat.label}
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Mobile submenu — accordion */}
              <AnimatePresence>
                {shopTapped && (
                  <motion.div
                    className="fs-shop-accordion"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: OVERLAY_EASE }}
                  >
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.param}
                        type="button"
                        className="fs-shop-accordion-item"
                        onClick={() => handleCategoryClick(cat.param)}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ABOUT US */}
            <motion.div
              className="fs-menu-link-wrap"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: OVERLAY_EASE, delay: 0.15 + STAGGER_DELAY * 2 }}
            >
              <Link to="/about" onClick={onClose} className="fs-menu-link">
                <span className={`fs-menu-link-text${pathname === '/about' ? ' fs-link-active' : ''}`}>ABOUT US</span>
                <span className="fs-menu-link-num">03</span>
              </Link>
            </motion.div>

            {/* CONTACT US */}
            <motion.div
              className="fs-menu-link-wrap"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5, ease: OVERLAY_EASE, delay: 0.15 + STAGGER_DELAY * 3 }}
            >
              <Link to="/contact" onClick={onClose} className="fs-menu-link">
                <span className={`fs-menu-link-text${pathname === '/contact' ? ' fs-link-active' : ''}`}>CONTACT US</span>
                <span className="fs-menu-link-num">04</span>
              </Link>
            </motion.div>
          </nav>

          {/* Bottom secondary */}
          <motion.div
            className="fs-menu-bottom"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.45 }}
          >
            <div className="fs-menu-divider" />
            <a
              href="https://instagram.com/navcci.perfume"
              target="_blank"
              rel="noopener noreferrer"
              className="fs-menu-secondary-link"
            >
              Instagram — @navcci.perfume
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
