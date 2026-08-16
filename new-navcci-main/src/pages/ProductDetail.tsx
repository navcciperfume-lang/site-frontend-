import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { ProductImageCarousel } from '../components/product/ProductImageCarousel';
import { AccordionFAQ } from '../components/product/AccordionFAQ';
import { ProductDetailsSection } from '../components/product/ProductDetailsSection';
import { YouMayAlsoLike } from '../components/product/YouMayAlsoLike';
import { NotesBreakdown } from '../components/product/NotesBreakdown';
import { StickyBuyBar } from '../components/product/StickyBuyBar';
import { PromoBanner } from '../components/sections/PromoBanner';
import { EmailSignup } from '../components/sections/EmailSignup';
import { Footer } from '../components/layout/Footer';
import type { ProductDetail as ProductDetailType } from '../types';

const BackArrow = () => (
  <svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 24, height: 24 }}>
    <path
      d="M 19 12 L 5 12 M 5 12 L 12 19 M 5 12 L 12 5"
      fill="transparent"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      stroke="#cec3b4"
    />
  </svg>
);

const SearchIcon = () => (
  <svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 24, height: 24 }}>
    <path
      d="M 18 18 L 12.803 12.803 M 12.803 12.803 C 14.16 11.446 15 9.571 15 7.5 C 15 3.358 11.642 0 7.5 0 C 3.358 0 0 3.358 0 7.5 C 0 11.642 3.358 15 7.5 15 C 9.571 15 11.446 14.16 12.803 12.803 Z"
      fill="transparent"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      stroke="#cec3b4"
      transform="translate(3 3)"
    />
  </svg>
);

const CartIcon = () => (
  <svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 24, height: 24 }}>
    <path
      d="M 12.625 8.25 L 12.625 3.75 C 12.625 1.679 10.947 0 8.875 0 C 6.804 0 5.125 1.679 5.125 3.75 L 5.125 8.25 M 16.481 6.257 L 17.745 18.257 C 17.815 18.922 17.294 19.5 16.626 19.5 L 1.125 19.5 C 0.457 19.5 -0.064 18.922 0.006 18.257 L 1.269 6.257 C 1.33 5.685 1.813 5.25 2.388 5.25 L 15.363 5.25 C 15.938 5.25 16.421 5.685 16.481 6.257 Z M 5.5 8.25 C 5.5 8.457 5.333 8.625 5.125 8.625 C 4.918 8.625 4.75 8.457 4.75 8.25 C 4.75 8.043 4.918 7.875 5.125 7.875 C 5.333 7.875 5.5 8.043 5.5 8.25 Z M 13 8.25 C 13 8.457 12.833 8.625 12.625 8.625 C 12.418 8.625 12.25 8.457 12.25 8.25 C 12.25 8.043 12.418 7.875 12.625 7.875 C 12.833 7.875 13 8.043 13 8.25 Z"
      fill="transparent"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      stroke="#cec3b4"
      transform="translate(3.5 2.25)"
    />
  </svg>
);

const LogoSVG = () => (
  <svg viewBox="0 0 35.099 39.207" overflow="visible" style={{ width: 35, height: 39 }}>
    <path
      d="M 17.245 35.167 C 17.371 34.996 17.49 34.854 17.509 34.852 C 17.528 34.85 17.709 35.034 17.911 35.262 C 18.442 35.859 19.214 36.115 20.434 36.1 C 21.571 36.086 21.524 36.03 21.363 37.184 L 21.286 37.745 L 14.18 37.682 L 14.144 36.885 L 14.108 36.089 L 15.019 36.021 C 16.063 35.943 16.913 35.617 17.245 35.167 Z M 24.41 20.605 C 26.534 18.557 27.257 17.926 27.313 18.073 C 27.354 18.18 27.489 18.771 27.614 19.385 L 27.841 20.503 L 26.38 21.978 C 25.576 22.789 24.46 23.921 23.899 24.493 L 22.879 25.534 L 23.381 29.084 C 23.657 31.036 23.882 32.798 23.882 32.998 C 23.882 33.408 23.678 33.625 22.967 33.973 C 21.577 34.653 20.102 34.835 19.385 34.417 C 18.829 34.093 18.39 33.168 18.39 32.322 L 18.39 31.653 L 20.131 30.008 L 21.871 28.362 L 21.726 25.847 L 21.582 23.332 L 24.41 20.605 Z M 7.701 19.139 C 7.83 18.424 7.978 17.854 8.03 17.873 C 8.082 17.891 9.344 19.144 10.834 20.656 L 13.543 23.406 L 13.455 25.952 L 13.367 28.499 L 15.088 30.136 L 16.809 31.773 L 16.806 32.376 C 16.798 33.675 16.289 34.51 15.405 34.674 C 14.413 34.858 11.636 34 11.317 33.412 C 11.213 33.219 11.294 32.361 11.675 29.634 C 11.947 27.693 12.196 25.985 12.23 25.838 C 12.28 25.618 11.856 25.131 9.879 23.14 C 8.553 21.804 7.467 20.65 7.467 20.575 C 7.467 20.5 7.573 19.854 7.701 19.139 Z M 25.866 13.293 C 27.058 12.15 28.082 11.214 28.142 11.214 C 28.499 11.214 29.847 13.955 30.314 15.631 C 30.608 16.684 30.647 17.036 30.651 18.69 C 30.655 20.137 30.603 20.764 30.425 21.463 C 30.089 22.775 29.392 24.304 28.575 25.516 C 27.838 26.612 25.402 29.219 25.184 29.147 C 25.116 29.125 24.908 28.337 24.721 27.397 L 24.381 25.688 L 25.016 25.101 C 25.366 24.778 26.476 23.768 27.482 22.856 C 28.489 21.943 29.332 21.118 29.354 21.021 C 29.377 20.924 29.107 19.543 28.756 17.953 L 28.117 15.061 L 26.518 16.603 C 25.639 17.451 24.151 18.891 23.211 19.803 C 22.271 20.715 21.487 21.393 21.469 21.311 C 21.451 21.229 21.366 20.415 21.28 19.503 L 21.125 17.844 L 22.412 16.608 C 23.12 15.928 24.674 14.436 25.866 13.293 Z M 9.116 12.327 C 9.493 10.258 9.923 8.659 10.062 8.706 C 10.101 8.719 13.559 12.188 17.798 16.445 L 25.508 24.19 L 25.366 27.383 L 25.224 30.576 L 27.602 32.965 L 29.98 35.353 L 29.975 36.113 C 29.965 37.705 29.34 38.711 28.267 38.907 C 27.059 39.128 23.687 37.934 23.292 37.222 C 23.165 36.993 23.262 35.935 23.726 32.618 C 24.055 30.291 24.354 28.213 24.403 28.063 C 24.476 27.839 23.96 27.228 21.583 24.838 C 20.006 23.253 18.707 21.839 18.707 21.755 C 18.707 21.671 18.835 20.908 18.991 20.119 L 19.274 18.682 L 17.698 20.263 C 16.821 21.143 15.281 22.7 14.205 23.784 C 13.128 24.869 12.203 25.799 12.188 25.821 C 12.173 25.844 11.99 25.594 11.79 25.283 L 11.427 24.718 L 12.127 23.957 C 12.512 23.537 13.654 22.299 14.675 21.179 C 15.697 20.058 16.563 19.104 16.584 19.029 C 16.606 18.955 16.387 18.167 16.11 17.352 L 15.606 15.871 L 13.957 17.526 C 13.05 18.436 11.462 20.04 10.407 21.139 C 9.352 22.238 8.473 23.174 8.453 23.206 C 8.433 23.238 8.323 22.888 8.219 22.452 L 8.03 21.662 L 8.78 20.91 C 9.193 20.498 10.33 19.352 11.323 18.351 C 12.316 17.35 13.148 16.493 13.168 16.422 C 13.189 16.351 12.977 15.572 12.719 14.746 L 12.249 13.24 L 10.724 14.771 C 9.885 15.613 8.423 17.087 7.424 18.096 C 6.426 19.106 5.597 19.945 5.58 20.021 C 5.563 20.098 5.671 20.454 5.837 20.825 L 6.139 21.5 L 5.258 22.384 C 4.305 23.338 2.695 24.963 1.602 26.072 C 0.51 27.18 0.478 27.228 0.562 27.021 C 0.587 26.96 0.783 26.189 0.994 25.368 L 1.379 23.868 L 0.679 23.167 C 0.294 22.782 -0.677 21.796 -1.544 20.918 C -2.411 20.041 -3.166 19.267 -3.187 19.186 C -3.208 19.106 -2.98 18.345 -2.7 17.533 L -2.189 16.046 L -3.623 14.504 C -4.412 13.661 -5.781 12.181 -6.717 11.169 C -7.654 10.156 -8.429 9.313 -8.448 9.285 C -8.467 9.257 -8.344 8.921 -8.171 8.57 L -7.856 7.928 L -8.592 7.191 C -8.997 6.786 -10.122 5.65 -11.103 4.663 C -12.084 3.676 -12.872 2.88 -12.891 2.854 C -12.91 2.828 -12.787 2.497 -12.614 2.15 C -12.441 1.803 -12.297 1.514 -12.286 1.494 L -12.267 1.458 L -14.065 0.028 L -15.864 -1.403 L -15.775 -2.584 L -15.686 -3.765 L -16.611 -4.693 L -17.536 -5.62 L -17.503 -6.448 C -17.485 -6.904 -17.287 -7.322 -16.987 -7.534 C -16.65 -7.77 -16.469 -7.791 -15.214 -7.467 C -13.789 -7.101 -12.409 -7.012 -12.065 -7.263 C -11.952 -7.345 -12.016 -7.752 -12.163 -8.498 L -12.43 -9.868 L -11.297 -11.004 C -10.674 -11.629 -9.601 -12.711 -8.89 -13.425 C -8.179 -14.138 -7.585 -14.739 -7.564 -14.763 C -7.544 -14.787 -7.362 -14.563 -7.156 -14.273 C -6.95 -13.982 -6.773 -13.742 -6.751 -13.718 C -6.728 -13.693 -6.901 -13.27 -7.156 -12.838 C -7.412 -12.406 -7.615 -12.055 -7.633 -12.026 C -7.651 -11.997 -7.53 -11.686 -7.349 -11.359 L -7.02 -10.766 L -7.765 -10.021 C -8.175 -9.611 -9.308 -8.472 -10.292 -7.482 C -11.275 -6.492 -12.071 -5.689 -12.091 -5.666 C -12.111 -5.643 -11.987 -5.31 -11.815 -4.961 L -11.502 -4.334 L -12.245 -3.59 C -12.653 -3.181 -13.787 -2.037 -14.775 -1.043 C -15.762 -0.049 -16.557 0.75 -16.577 0.775 C -16.597 0.8 -16.474 1.133 -16.302 1.482 C -16.13 1.831 -15.987 2.124 -15.976 2.147 L -15.957 2.189 L -14.159 3.619 L -12.36 5.049 L -12.393 5.877 C -12.411 6.333 -12.609 6.751 -12.909 6.963 C -13.246 7.199 -13.427 7.22 -14.682 6.896 C -16.107 6.53 -17.487 6.441 -17.831 6.692 C -17.944 6.774 -17.88 7.181 -17.733 7.927 L -17.466 9.297 L -18.599 10.433 C -19.222 11.058 -20.295 12.14 -21.006 12.854 C -21.717 13.567 -22.311 14.168 -22.332 14.192 C -22.352 14.216 -22.229 14.549 -22.057 14.898 C -21.885 15.247 -21.741 15.54 -21.731 15.563 L -21.711 15.605 L -19.913 17.035 L -18.114 18.465 L -18.147 19.293 C -18.165 19.749 -18.363 20.167 -18.663 20.379 C -19 20.615 -19.181 20.636 -20.436 20.312 C -21.861 19.946 -23.241 19.857 -23.585 20.108 C -23.698 20.19 -23.634 20.597 -23.487 21.343 L -23.22 22.713 L -24.353 23.849 C -24.976 24.474 -26.049 25.556 -26.76 26.27 C -27.471 26.983 -28.065 27.584 -28.086 27.608 C -28.106 27.632 -27.983 27.965 -27.811 28.314 C -27.639 28.663 -27.495 28.956 -27.484 28.979 L -27.465 29.021 L -25.667 30.451 L -23.868 31.881 L -23.901 32.709 C -23.919 33.165 -24.117 33.583 -24.417 33.795 C -24.754 34.031 -24.935 34.052 -26.19 33.728 C -27.615 33.362 -28.995 33.273 -29.339 33.524 C -29.452 33.606 -29.388 34.013 -29.241 34.759 L -28.974 36.129 L -28.974 36.129 L -26.53 36.11 L -26.53 36.11 L -24.864 37.779 L -24.839 37.805 L -24.838 37.805 L -24.865 37.778 L -26.531 36.109 L -28.974 36.129 L -28.974 36.129 L -28.973 36.129 L -26.53 36.11 L -24.864 37.779 L -24.865 37.778 L -24.839 37.805 L -24.838 37.805 L -24.864 37.779 L -26.53 36.11 L -28.974 36.129 C -28.974 36.129 -28.974 36.129 -28.974 36.129 L -24.864 37.779 L -26.53 36.11 L -24.865 37.778"
      fill="#987000"
    />
  </svg>
);

const defaultProduct: ProductDetailType = {
  id: 'cozy-fox',
  name: 'Cozy Fox',
  category: 'FOR HIM',
  volume: '100ML',
  salePrice: 120,
  originalPrice: 200,
  discount: 40,
  image: '/images/cozy-fox.png',
  slug: 'cozy-fox',
  description: 'Cozy Fox opens with a crisp, juicy freshness before revealing a warmer and more textured heart. Soft woods and subtle sweetness gradually emerge, creating a comforting character that feels both polished and inviting.',
  scentFeel: 'Crisp - Fruity - Warm - Earthy',
  notesDescription: 'Cozy Fox is built around contrast — the freshness of its opening meeting the warmth and earthiness of its dry down.',
  accordions: [
    {
      title: 'Scent Character',
      content: 'Gourmand - Floral - Sweet - Warm',
    },
    {
      title: 'Product Description',
      content: 'Opening\nCrisp & juicy\n\nHeart\nWarm & textured\n\nDry Down\nEarthy & woody',
    },
    {
      title: 'How To Wear',
      content: 'Apply the fragrance directly to pulse points such as the wrists, neck and behind the ears. For a softer, more diffused scent, lightly mist onto the skin from a recommended distance. Allow the fragrance to settle naturally rather than rubbing it in. For best results: Apply to clean, moisturised skin and let the fragrance develop naturally throughout the day.',
    },
  ],
  notes: [
    { title: 'OPENING', description: 'Crisp & juicy' },
    { title: 'Heart', description: 'Warm & textured' },
    { title: 'Dry Down', description: 'Fruity Freshness - Soft Woods - Warm Sweetness - Earthy Woods' },
  ],
  images: [
    '/images/cozy-fox.png',
    '/images/cozy-fox-back.png',
  ],
};

export function ProductDetail() {
  const { id } = useParams();
  const products = useProducts();
  const product = (products.find((p) => p.id === id) as ProductDetailType) || { ...defaultProduct, id: id || 'cozy-fox' };

  return (
    <div className="min-h-screen w-full bg-nav-bg overflow-clip flex flex-col relative">
      {/* Promo Banner */}
      <PromoBanner />

      {/* Navigation Bar — matches homepage Navbar structure */}
      <div
        style={{
          height: 'min-content',
          overflow: 'clip',
          zIndex: 3,
          flexFlow: 'column',
          flex: 'none',
          alignItems: 'center',
          gap: 0,
          padding: 0,
          display: 'flex',
          position: 'relative',
        }}
      >
        <div style={{ flex: 'none', width: '100%', height: 'auto', position: 'relative' }}>
          <div
            style={{
              height: 'min-content',
              overflow: 'clip',
              flexFlow: 'column',
              alignItems: 'center',
              gap: 8,
              width: '100%',
              padding: '16px 8px 8px',
              display: 'flex',
              position: 'relative',
            }}
          >
            {/* Nav bar pill */}
            <div
              style={{
                height: 56,
                overflow: 'clip',
                zIndex: 4,
                flexFlow: 'row',
                flex: 'none',
                placeContent: 'center space-between',
                alignItems: 'center',
                width: '100%',
                padding: 16,
                display: 'flex',
                position: 'relative',
                backgroundColor: '#171713',
                borderRadius: 64,
                borderBottom: '0.25px solid rgb(204, 204, 204)',
                boxSizing: 'border-box',
              }}
            >
              {/* Left: Back button + spacer */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  zIndex: 1,
                }}
              >
                <Link
                  to="/"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    textDecoration: 'none',
                  }}
                >
                  <BackArrow />
                </Link>
                <div style={{ width: 24 }} />
              </div>

              {/* Center: Logo */}
              <div
                style={{
                  display: 'flex',
                  flex: '1 0 0',
                  justifyContent: 'center',
                  alignItems: 'center',
                  overflow: 'visible',
                }}
              >
                <div
                  style={{
                    height: 48,
                    width: 68,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    overflow: 'clip',
                  }}
                >
                  <LogoSVG />
                </div>
              </div>

              {/* Right: Search + Cart */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  height: 39,
                  zIndex: 1,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label="Search"
                >
                  <SearchIcon />
                </div>
                <Link
                  to="/cart"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    cursor: 'pointer',
                    textDecoration: 'none',
                  }}
                >
                  <CartIcon />
                </Link>
              </div>

              {/* Background overlay (matching homepage) */}
              <div
                style={{
                  zIndex: 0,
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'rgb(250, 250, 250)',
                  opacity: 0,
                  pointerEvents: 'none',
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Product Image Carousel */}
      <ProductImageCarousel images={product.images || [product.image]} />

      {/* Accordion FAQ */}
      <AccordionFAQ items={product.accordions || defaultProduct.accordions} />

      {/* Product Details */}
      <ProductDetailsSection
        scentFeel={product.scentFeel || defaultProduct.scentFeel}
        description={product.description || defaultProduct.description}
        notesDescription={product.notesDescription || defaultProduct.notesDescription}
        productImage={product.images?.[1] || product.image}
      />

      {/* You May Also Like */}
      <YouMayAlsoLike products={products.filter((p) => p.id !== product.id).slice(0, 4)} />

      {/* Notes Breakdown */}
      <NotesBreakdown
        notes={product.notes || defaultProduct.notes}
        productImage={product.images?.[1] || product.image}
      />

      {/* Email Signup */}
      <EmailSignup />

      {/* Footer */}
      <Footer />

      {/* Sticky Buy Bar (Mobile) */}
      <StickyBuyBar
        name={product.name}
        salePrice={product.salePrice || 120}
        originalPrice={product.originalPrice || 200}
      />
    </div>
  );
}
