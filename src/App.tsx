import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, lazy, Suspense, useState, useCallback } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { NewsletterAndInstagram } from './components/sections/NewsletterAndInstagram';
import { CartDrawer } from './components/layout/CartDrawer';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';
import { ToastProvider } from './context/ToastContext';
import { ToastContainer } from './components/ui/ToastContainer';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { SEO } from './components/ui/SEO';
import { SplashScreen } from './components/ui/SplashScreen';
import { Link } from 'react-router-dom';

const HeroCarousel = lazy(() => import('./components/sections/HeroCarousel').then(m => ({ default: m.HeroCarousel })));
const Bestsellers = lazy(() => import('./components/sections/Bestsellers').then(m => ({ default: m.Bestsellers })));
const PromoBanner = lazy(() => import('./components/sections/PromoBanner').then(m => ({ default: m.PromoBanner })));
const SpottedOnStars = lazy(() => import('./components/sections/SpottedOnStars').then(m => ({ default: m.SpottedOnStars })));
const CinematicTransition = lazy(() => import('./components/sections/CinematicTransition').then(m => ({ default: m.CinematicTransition })));
const Categories = lazy(() => import('./components/sections/Categories').then(m => ({ default: m.Categories })));
const DarkTransition = lazy(() => import('./components/sections/DarkTransition').then(m => ({ default: m.DarkTransition })));
const ProductDetail = lazy(() => import('./pages/ProductDetail').then(m => ({ default: m.ProductDetail })));
const Shop = lazy(() => import('./pages/Shop').then(m => ({ default: m.Shop })));
const Login = lazy(() => import('./pages/Login').then(m => ({ default: m.Login })));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword').then(m => ({ default: m.ForgotPassword })));
const Register = lazy(() => import('./pages/Register').then(m => ({ default: m.Register })));
const AuthCallback = lazy(() => import('./pages/AuthCallback').then(m => ({ default: m.AuthCallback })));
const Account = lazy(() => import('./pages/Account').then(m => ({ default: m.Account })));
const Privacy = lazy(() => import('./pages/Privacy').then(m => ({ default: m.Privacy })));
const Refund = lazy(() => import('./pages/Refund').then(m => ({ default: m.Refund })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Faq = lazy(() => import('./pages/Faq').then(m => ({ default: m.Faq })));
const Contact = lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })));
const Checkout = lazy(() => import('./pages/Checkout').then(m => ({ default: m.Checkout })));
const OrderReceived = lazy(() => import('./pages/OrderReceived').then(m => ({ default: m.OrderReceived })));

function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [pathname, navigationType]);

  return null;
}

function PageLoader() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--page-bg, #fafafa)',
    }}>
      <div style={{
        width: 32,
        height: 32,
        border: '2px solid rgba(23,23,19,0.08)',
        borderTopColor: '#987000',
        borderRadius: '50%',
        animation: 'spin-logo 0.8s linear infinite',
      }} />
    </div>
  );
}

function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <SEO />
      <Suspense fallback={<PageLoader />}>
        <DarkTransition />
        <div className="home-container">
          <HeroCarousel />
          <Bestsellers />
          <PromoBanner />
          <CinematicTransition />
          <Categories />
          <SpottedOnStars />
          <NewsletterAndInstagram />
          <Footer />
          <style>{`
            .home-container {
              min-height: 100vh;
              width: 100%;
              margin: 0;
              background-color: var(--page-bg);
              overflow: clip;
              display: flex;
              flex-direction: column;
              gap: 48px;
              padding: 0;
              position: relative;
              z-index: 1;
              align-items: center;
              transition: background-color var(--theme-transition);
            }
          `}</style>
        </div>
      </Suspense>
    </motion.div>
  );
}

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as const },
};

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><Shop /></Suspense></motion.div>} />
        <Route path="/product/:id" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><ProductDetail /></Suspense></motion.div>} />
         <Route path="/login" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><Login /></Suspense></motion.div>} />
         <Route path="/forgot-password" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><ForgotPassword /></Suspense></motion.div>} />
        <Route path="/register" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><Register /></Suspense></motion.div>} />
        <Route path="/auth/callback" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><AuthCallback /></Suspense></motion.div>} />
        <Route path="/account" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><Account /></Suspense></motion.div>} />
        <Route path="/privacy" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><Privacy /></Suspense></motion.div>} />
        <Route path="/refund" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><Refund /></Suspense></motion.div>} />
        <Route path="/about" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><About /></Suspense></motion.div>} />
        <Route path="/faq" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><Faq /></Suspense></motion.div>} />
        <Route path="/contact" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><Contact /></Suspense></motion.div>} />
        <Route path="/checkout" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><Checkout /></Suspense></motion.div>} />
        <Route path="/order-received" element={<motion.div {...fade}><Suspense fallback={<PageLoader />}><OrderReceived /></Suspense></motion.div>} />
        <Route path="*" element={<motion.div {...fade}><NotFound /></motion.div>} />
      </Routes>
    </AnimatePresence>
  );
}

function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--page-bg)',
      fontFamily: '"Instrument Sans", sans-serif',
      padding: 24,
      textAlign: 'center',
    }}>
      <SEO title="Page Not Found" />
      <h1 style={{ fontFamily: '"Instrument Serif", serif', fontSize: 72, color: '#1a1a1a', margin: 0 }}>404</h1>
      <p style={{ color: '#655e53', marginTop: 8, marginBottom: 32 }}>This page doesn't exist.</p>
      <Link to="/" style={{
        display: 'inline-flex',
        alignItems: 'center',
        height: 48,
        padding: '0 32px',
        border: '1px solid #1a1a1a',
        borderRadius: 64,
        backgroundColor: 'transparent',
        fontFamily: '"Instrument Sans", sans-serif',
        fontSize: 13,
        fontWeight: 500,
        letterSpacing: '0.03em',
        color: '#1a1a1a',
        textTransform: 'uppercase',
        textDecoration: 'none',
        cursor: 'pointer',
      }}>
        Back to Home
      </Link>
    </div>
  );
}

function App() {
  const [splashDone, setSplashDone] = useState(() => {
    return sessionStorage.getItem('splash-done') === '1';
  });

  const handleSplashComplete = useCallback(() => {
    sessionStorage.setItem('splash-done', '1');
    setSplashDone(true);
  }, []);

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ToastProvider>
          <ProductProvider>
            <CartProvider>
              {!splashDone && <SplashScreen onComplete={handleSplashComplete} />}
              <ScrollToTop />
              <Navbar />
              <CartDrawer />
              <ToastContainer />
              <AnimatedRoutes />
            </CartProvider>
          </ProductProvider>
        </ToastProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
