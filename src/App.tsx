import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { NewsletterAndInstagram } from './components/sections/NewsletterAndInstagram';
import { CartDrawer } from './components/layout/CartDrawer';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';
import { ToastProvider } from './context/ToastContext';
import { ToastContainer } from './components/ui/ToastContainer';
import { HeroCarousel } from './components/sections/HeroCarousel';
import { Bestsellers } from './components/sections/Bestsellers';
import { PromoBanner } from './components/sections/PromoBanner';
import { SpottedOnStars } from './components/sections/SpottedOnStars';
import { BrandDetails } from './components/sections/BrandDetails';
import { Categories } from './components/sections/Categories';
import { ProductDetail } from './pages/ProductDetail';
import { Shop } from './pages/Shop';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Account } from './pages/Account';
import { Privacy } from './pages/Privacy';
import { Refund } from './pages/Refund';
import { About } from './pages/About';
import { Faq } from './pages/Faq';
import { Contact } from './pages/Contact';
import { Checkout } from './pages/Checkout';

function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // Only force a top scroll on forward navigation (PUSH/REPLACE). On
    // back/forward (POP) navigation, leave it to the browser so the user
    // returns to the exact scroll position they left the previous page at.
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [pathname, navigationType]);

  return null;
}

function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="home-container">
        <HeroCarousel />
        <Bestsellers />
        <PromoBanner />
        <SpottedOnStars />
        <BrandDetails />
        <Categories />
        <NewsletterAndInstagram />
        <Footer />
        <style>{`
          .home-container {
            min-height: 100vh;
            width: 100%;
            margin: 0;
            background-color: #fafafa;
            overflow: clip;
            display: flex;
            flex-direction: column;
            gap: 48px;
            padding: 0;
            position: relative;
            align-items: center;
          }
        `}</style>
      </div>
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
        <Route path="/shop" element={<motion.div {...fade}><Shop /></motion.div>} />
        <Route path="/product/:id" element={<motion.div {...fade}><ProductDetail /></motion.div>} />
        <Route path="/login" element={<motion.div {...fade}><Login /></motion.div>} />
        <Route path="/register" element={<motion.div {...fade}><Register /></motion.div>} />
        <Route path="/account" element={<motion.div {...fade}><Account /></motion.div>} />
        <Route path="/privacy" element={<motion.div {...fade}><Privacy /></motion.div>} />
        <Route path="/refund" element={<motion.div {...fade}><Refund /></motion.div>} />
        <Route path="/about" element={<motion.div {...fade}><About /></motion.div>} />
        <Route path="/faq" element={<motion.div {...fade}><Faq /></motion.div>} />
        <Route path="/contact" element={<motion.div {...fade}><Contact /></motion.div>} />
        <Route path="/checkout" element={<motion.div {...fade}><Checkout /></motion.div>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ProductProvider>
      <CartProvider>
        <ToastProvider>
          <ScrollToTop />
          {/* Single navbar for the whole site */}
          <Navbar />
          <CartDrawer />
          <ToastContainer />
          <AnimatedRoutes />
        </ToastProvider>
      </CartProvider>
      </ProductProvider>
    </BrowserRouter>
  );
}

export default App;
