import { BrowserRouter, Routes, Route } from 'react-router-dom';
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

function HomePage() {
  return (
    <div className="home-container">
      <HeroCarousel />
      <Bestsellers />
      <PromoBanner />
      <SpottedOnStars />
      <BrandDetails />
      <Categories />
      <EmailSignup />
      <Footer />
      <Navbar />
      <style>{`
        .home-container {
          min-height: 100vh;
          width: 100%;
          margin: 0;
          background-color: rgb(238,236,230);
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
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
