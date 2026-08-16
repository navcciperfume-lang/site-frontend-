import { useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { ProductImageCarousel } from '../components/product/ProductImageCarousel';
import { AccordionFAQ } from '../components/product/AccordionFAQ';
import { ProductDetailsSection } from '../components/product/ProductDetailsSection';
import { YouMayAlsoLike } from '../components/product/YouMayAlsoLike';
import { NotesBreakdown } from '../components/product/NotesBreakdown';
import { StickyBuyBar } from '../components/product/StickyBuyBar';
import { BuyBox } from '../components/product/BuyBox';
import { EmailSignup } from '../components/sections/EmailSignup';
import { Footer } from '../components/layout/Footer';

export function ProductDetail() {
  const { id } = useParams();
  const products = useProducts();
  const product = products.find((p) => p.id === id) ?? products[0];

  return (
    <div className="min-h-screen w-full bg-nav-bg overflow-clip flex flex-col relative">

      {/* Hero: media column + buy column */}
      <div className="product-hero-grid">
        <div className="product-hero-media">
          <ProductImageCarousel images={product.images} />
        </div>

        <div className="product-hero-right">
          <div className="product-hero-buybox hidden-mobile">
            <BuyBox
              category={product.category}
              volume={product.volume}
              name={product.name}
              salePrice={product.salePrice}
              originalPrice={product.originalPrice}
              discount={product.discount}
            />
          </div>

          <div className="product-hero-details">
            <ProductDetailsSection
              scentFeel={product.scentFeel}
              description={product.description}
            />
          </div>

          <div className="product-hero-accordion">
            <AccordionFAQ items={product.accordions} />
          </div>
        </div>
      </div>

      {/* Scent Character: cinematic video band + the note carousel */}
      <NotesBreakdown
        notes={product.notes}
        notesDescription={product.notesDescription}
        productName={product.name}
        posterImage={product.images[1] ?? product.image}
      />

      <YouMayAlsoLike products={products.filter((p) => p.id !== product.id).slice(0, 4)} />

      <EmailSignup />

      <Footer />

      <StickyBuyBar
        name={product.name}
        salePrice={product.salePrice}
        originalPrice={product.originalPrice}
      />
    </div>
  );
}
