import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogoSVG } from './Navbar';
import { liftUp, T, viewport } from '../../hooks/useScrollReveal';

const companyLinks = [
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const shopLinks = [
  { label: 'For Him', to: '/shop?category=him' },
  { label: 'For Her', to: '/shop?category=her' },
  { label: 'Unisex', to: '/shop?category=unisex' },
  { label: 'Best Sellers', to: '/shop' },
];

const helpLinks = [
  { label: 'FAQs', to: '/faq' },
  { label: 'Shipping & Delivery', to: '/faq' },
  { label: 'Returns & Refunds', to: '/refund' },
  { label: 'Terms & Conditions', to: '/privacy' },
  { label: 'Privacy Policy', to: '/privacy' },
];

const policyLinks = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Refund Policy', to: '/refund' },
  { label: 'Terms & Conditions', to: '/privacy' },
];

export function Footer() {
  return (
    <footer className="footer">
      {/* ── Content layer ── */}
      <div className="footer-inner">
        {/* Logo + NAVCCI wordmark row */}
        <motion.div
          className="footer-brand-row"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={liftUp}
          transition={T.lift}
        >
          <div className="footer-logo">
            <LogoSVG />
          </div>
          <h1 className="footer-wordmark">NAVCCI</h1>
        </motion.div>

        {/* ── Info columns ── */}
        <motion.div
          className="footer-info"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={liftUp}
          transition={{ ...T.lift, delay: 0.2 }}
        >
          {/* About */}
          <div className="footer-col footer-col--about">
            <p className="footer-about-text">
              NAVCCI is a luxury perfume house crafting timeless fragrances that celebrate individuality and elevate every moment.
            </p>
          </div>

          {/* Company */}
          <div className="footer-col">
            <h4 className="footer-col-heading">COMPANY</h4>
            {companyLinks.map((link) => (
              <Link key={link.label} to={link.to} className="footer-link">{link.label}</Link>
            ))}
          </div>

          {/* Shop */}
          <div className="footer-col">
            <h4 className="footer-col-heading">SHOP</h4>
            {shopLinks.map((link) => (
              <Link key={link.label} to={link.to} className="footer-link">{link.label}</Link>
            ))}
          </div>

          {/* Help */}
          <div className="footer-col">
            <h4 className="footer-col-heading">HELP</h4>
            {helpLinks.map((link) => (
              <Link key={link.label} to={link.to} className="footer-link">{link.label}</Link>
            ))}
          </div>
        </motion.div>

        {/* ── Bottom bar ── */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <span className="footer-lang">
              <span className="footer-flag">🇮🇳</span> MADE IN INDIA
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="footer-lang-arrow">
                <path d="M6 9l6 6l6-6" />
              </svg>
            </span>
          </div>
          <span className="footer-copyright">&copy; 2024 NAVCCI. All rights reserved.</span>
          <div className="footer-bottom-right">
            <a href="https://instagram.com/navcci.perfume" target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://facebook.com/navcci.perfume" target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="https://pinterest.com/navcci" target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="Pinterest">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.425 1.808-2.425.853 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.527-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
