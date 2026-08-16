import { Link } from 'react-router-dom';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

const AddToBagIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 224 224" fill="none" style={{ width: 18, height: 16 }}>
    <g fill="none" stroke="currentColor" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
      <path d="M61 94L50 197C49 203 53 207 59 207L165 207C171 207 175 203 174 197L169 162"/>
      <path d="M62 94C63 88 67 85 73 85L151 85"/>
      <path d="M84 85L84 72C84 56 94 48 108 48C123 48 134 57 135 72L135 78"/>
      <circle cx="84" cy="96" r="6" fill="currentColor" stroke="none"/>
      <path d="M172 89L172 133"/>
      <path d="M150 111L194 111"/>
    </g>
  </svg>
);

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#eeece6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div
      className="product-card"
      style={{
        height: 'auto',
        overflow: 'clip',
        backgroundColor: '#efe8df',
        flexFlow: 'column',
        flex: '1 0 0',
        justifyContent: 'center flex-start',
        alignSelf: 'stretch',
        alignItems: 'center',
        gap: 12,
        width: '1px',
        padding: 0,
        display: 'flex',
        position: 'relative',
      }}
    >
      {/* Image area */}
      <div
        style={{
          height: 250,
          overflow: 'clip',
          flexFlow: 'column',
          flex: 'none',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 0,
          width: '100%',
          padding: '4px 0 6px',
          display: 'flex',
          position: 'relative',
        }}
      >
        <Link
          to={`/product/${product.id}`}
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div
            style={{
              aspectRatio: 0.762162,
              height: 'auto',
              overflow: 'clip',
              flex: 'none',
              width: 141,
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                borderRadius: 'inherit',
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
              }}
            >
              <img
                src={product.image}
                alt={product.name}
              style={{
                display: 'block',
                width: '100%',
                height: '100%',
                objectPosition: 'center',
                objectFit: 'cover',
              }}
              loading="lazy"
            />
          </div>
        </div>
      </Link>
      </div>

      {/* Text area */}
      <div
        style={{
          height: 'min-content',
          overflow: 'clip',
          flexFlow: 'column',
          flex: 'none',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 16,
          width: '100%',
          padding: '0 16px',
          display: 'flex',
          position: 'relative',
        }}
      >
        {/* Header block */}
        <div
          style={{
            height: 'min-content',
            overflow: 'clip',
            flexFlow: 'column',
            flex: 'none',
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            gap: 8,
            width: '100%',
            padding: 0,
            display: 'flex',
            position: 'relative',
          }}
        >
          {/* Category + Volume row */}
          <div
            style={{
              height: 'min-content',
              overflow: 'clip',
              flexFlow: 'row',
              flex: 'none',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: '100%',
              padding: 0,
              display: 'flex',
              position: 'relative',
            }}
          >
            <p
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 16,
                fontWeight: 400,
                lineHeight: '1em',
                color: 'rgb(129, 119, 103)',
                margin: 0,
              }}
            >
              {product.category}
            </p>
            <p
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                fontStyle: 'italic',
                letterSpacing: '0.03em',
                lineHeight: '1em',
                color: 'rgb(129, 119, 103)',
                textTransform: 'uppercase',
                margin: 0,
              }}
            >
              {product.volume}
            </p>
          </div>

          {/* Product name */}
          <p
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: '0.14em',
              lineHeight: '1em',
              color: 'rgb(23, 23, 19)',
              margin: 0,
            }}
          >
            {product.name}
          </p>
        </div>
      </div>

      {/* Price row */}
      <div
        style={{
          height: 'min-content',
          overflow: 'clip',
          flexFlow: 'row',
          flex: 'none',
          justifyContent: 'flex-start',
          alignItems: 'center',
          gap: 8,
          width: '100%',
          padding: '0 16px',
          display: 'flex',
          position: 'relative',
        }}
      >
        {/* Price values */}
        <div
          style={{
            height: 'min-content',
            overflow: 'clip',
            flexFlow: 'row',
            flex: 'none',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: 4,
            width: 'min-content',
            padding: 0,
            display: 'flex',
            position: 'relative',
          }}
        >
          <p
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              lineHeight: '1em',
              textAlign: 'center',
              color: 'rgb(23, 23, 19)',
              margin: 0,
            }}
          >
            ${product.salePrice}
          </p>
          <p
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              fontWeight: 500,
              lineHeight: '1em',
              textAlign: 'center',
              color: 'rgba(23, 23, 19, 0.48)',
              textDecoration: 'line-through',
              margin: 0,
            }}
          >
            ${product.originalPrice}
          </p>
        </div>

        {/* Discount badge */}
        <div
          style={{
            backgroundColor: '#e8b015',
            height: 'auto',
            overflow: 'visible',
            flexFlow: 'column',
            flex: 'none',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 6,
            width: 'fit-content',
            padding: '3px 6px',
            display: 'flex',
            position: 'relative',
          }}
        >
          <p
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: '0.3px',
              lineHeight: '1em',
              textAlign: 'center',
              color: 'rgb(23, 23, 19)',
              margin: 0,
            }}
          >
            {product.discount}% OFF
          </p>
        </div>
      </div>

      {/* Buttons row */}
      <div
        style={{
          height: 'min-content',
          overflow: 'visible',
          flexFlow: 'row',
          flex: 'none',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 8,
          width: '100%',
          marginTop: 'auto',
          padding: '16px 16px 16px',
          display: 'flex',
          position: 'relative',
        }}
      >
        {/* Add to bag button */}
        <button
          type="button"
          style={{
            height: 40,
            flex: '1 1 0',
            minWidth: 0,
            backgroundColor: 'rgb(238, 236, 230)',
            borderRadius: 64,
            flexFlow: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 6,
            padding: '0 12px',
            display: 'flex',
            border: '1px solid #171713',
            color: '#171713',
            cursor: 'pointer',
          }}
          aria-label="Add to bag"
        >
          <span
            style={{
              fontFamily: '"Instrument Sans", sans-serif',
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: '0.03em',
              lineHeight: '1em',
              color: 'rgb(23, 23, 19)',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              transform: 'translateY(1px)',
            }}
          >
            ADD TO BAG
          </span>
          <span style={{ display: 'flex', alignItems: 'center', transform: 'translateY(-1px)' }}>
            <AddToBagIcon />
          </span>
        </button>

        {/* Shop Now button */}
        <Link
          to={`/product/${product.id}`}
          style={{ textDecoration: 'none', flex: '1 1 0', minWidth: 0, display: 'flex' }}
        >
          <div
            style={{
              backgroundColor: 'rgb(23, 23, 19)',
              height: 40,
              flex: '1 1 0',
              borderRadius: 64,
              flexFlow: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 8,
              padding: '0 12px',
              display: 'flex',
              cursor: 'pointer',
              boxSizing: 'border-box',
            }}
          >
            <span
              style={{
                fontFamily: '"Instrument Sans", sans-serif',
                fontSize: 13,
                fontWeight: 500,
                letterSpacing: '0.03em',
                lineHeight: '1em',
                color: 'rgb(244, 241, 234)',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                transform: 'translateY(1px)',
              }}
            >
              SHOP NOW
            </span>
            <span style={{ display: 'flex', alignItems: 'center', transform: 'translateY(-1px)' }}>
              <ArrowRight />
            </span>
          </div>
        </Link>
      </div>

      <style>{`
        @media (max-width: 809.98px) {
          .product-card {
            height: 1fr !important;
            flex: none !important;
            width: 100% !important;
            place-self: start;
          }
        }
      `}</style>
    </div>
  );
}
