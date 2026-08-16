import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroCarousel } from './components/sections/HeroCarousel';
import { Bestsellers } from './components/sections/Bestsellers';
import { PromoBanner } from './components/sections/PromoBanner';
import { SpottedOnStars } from './components/sections/SpottedOnStars';
import { BrandDetails } from './components/sections/BrandDetails';
import { Categories } from './components/sections/Categories';
import { EmailSignup } from './components/sections/EmailSignup';
import { ProductDetail } from './pages/ProductDetail';
import { Shop } from './pages/Shop';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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
        <EmailSignup />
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
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      {/* Single navbar for the whole site */}
      <Navbar />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;
