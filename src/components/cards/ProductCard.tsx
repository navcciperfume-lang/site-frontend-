import { Link } from 'react-router-dom';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

const AddToBagIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="13.5 12.25 168 168" fill="none" style={{ width: 16, height: 16 }}>
    <path d="M50 63.5H31L20 169.5H155L151 127" stroke="currentColor" strokeWidth="13" strokeLinejoin="miter" />
    <path d="M31 63.5L117 64.0119" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M57.6045 65C56.7467 60.0896 56.8024 55.0215 57.7678 50.1384C58.7331 45.2553 60.5857 40.671 63.2001 36.6953C65.8146 32.7196 69.1301 29.4453 72.9224 27.0937C76.7147 24.7421 80.8955 23.368 85.1821 23.0643C89.4687 22.7607 93.7612 23.5345 97.7695 25.3335C101.778 27.1325 105.408 29.9147 108.416 33.4921C111.423 37.0695 113.737 41.3587 115.202 46.0697C116.666 50.7807 117.247 55.8036 116.904 60.7991" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M59 63.5V81" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M145 51V111M115 81H175" stroke="currentColor" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="miter" />
    <path d="M59 93.5C63.1421 93.5 66.5 90.1421 66.5 86C66.5 81.8579 63.1421 78.5 59 78.5C54.8579 78.5 51.5 81.8579 51.5 86C51.5 90.1421 54.8579 93.5 59 93.5Z" fill="currentColor" />
  </svg>
);

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="pcard">
      <Link to={`/product/${product.id}`} className="pcard-media" aria-label={product.name}>
        <img src={product.image} alt={product.name} loading="lazy" draggable={false} />
        {product.discount > 0 && <span className="pcard-badge">{product.discount}% OFF</span>}
      </Link>

      <button
        type="button"
        className="pcard-bag"
        onMouseDown={(e) => e.preventDefault()}
        aria-label={`Add ${product.name} to bag`}
      >
        <AddToBagIcon />
      </button>

      <div className="pcard-info">
        <p className="pcard-category">{product.category}</p>

        <div className="pcard-row">
          <Link to={`/product/${product.id}`} className="pcard-name">
            {product.name}
          </Link>
          <div className="pcard-prices">
            <span className="pcard-was">${product.originalPrice}</span>
            <span className="pcard-now">${product.salePrice}</span>
          </div>
        </div>
      </div>

      <div className="pcard-cta">
        <Link to={`/product/${product.id}`} className="pcard-shop">
          SHOP NOW
        </Link>
      </div>
    </article>
  );
}
