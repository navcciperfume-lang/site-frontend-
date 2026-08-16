import { useRef } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';

interface YouMayAlsoLikeProps {
  products: Product[];
}

export function YouMayAlsoLike({ products }: YouMayAlsoLikeProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      style={{
        height: 'min-content',
        flexFlow: 'column',
        flex: '1 0 0',
        gap: 0,
        width: '100%',
        display: 'flex',
        position: 'relative',
      }}
    >
      {/* Section Label */}
      <div
        style={{
          height: 'min-content',
          flexFlow: 'row',
          gap: 6,
          width: '100%',
          padding: '0 16px',
          display: 'flex',
          position: 'relative',
        }}
      >
        <h2
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 18,
            fontWeight: 500,
            letterSpacing: '0.14em',
            lineHeight: '1em',
            textTransform: 'uppercase',
            color: '#171713',
            margin: 0,
          }}
        >
          YOU MAY ALSO LIKE
        </h2>
      </div>

      {/* Product Cards Scroll */}
      <div
        ref={scrollRef}
        className="hide-scrollbar"
        style={{
          flexFlow: 'row',
          gap: 16,
          width: '100%',
          height: 'min-content',
          padding: '0 16px',
          overflow: 'auto',
          display: 'flex',
          position: 'relative',
        }}
      >
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <div
              style={{
                height: 332,
                width: 'min-content',
                flexFlow: 'column',
                gap: 12,
                padding: 0,
                flexShrink: 0,
                display: 'flex',
                position: 'relative',
              }}
            >
              {/* Product Image */}
              <div
                style={{
                  height: 250,
                  width: 191,
                  overflow: 'clip',
                  zIndex: 2,
                  flexShrink: 0,
                  position: 'relative',
                }}
              >
                <div style={{ aspectRatio: 0.762162, height: 'auto', overflow: 'clip', flex: 'none', width: 191, position: 'relative' }}>
                  <div style={{ position: 'absolute', borderRadius: 'inherit', top: 0, right: 0, bottom: 0, left: 0 }}>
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
              </div>

              {/* Product Labels */}
              <div
                style={{
                  width: 191,
                  flexFlow: 'column',
                  gap: 16,
                  display: 'flex',
                  position: 'relative',
                }}
              >
                {/* Category + Size */}
                <div
                  style={{
                    flexFlow: 'column',
                    gap: 8,
                    width: '100%',
                    display: 'flex',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      flexFlow: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: '100%',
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
                        color: '#817767',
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
                        fontWeight: 400,
                        letterSpacing: '0.03em',
                        lineHeight: '1em',
                        textTransform: 'uppercase',
                        color: '#817767',
                        margin: 0,
                      }}
                    >
                      {product.volume}
                    </p>
                  </div>

                  {/* Product Name */}
                  <p
                    style={{
                      fontFamily: '"Instrument Sans", sans-serif',
                      fontSize: 13,
                      fontWeight: 600,
                      letterSpacing: '0.14em',
                      lineHeight: '1em',
                      color: '#171713',
                      margin: 0,
                    }}
                  >
                    {product.name}
                  </p>
                </div>

                {/* Price Section */}
                <div
                  style={{
                    flexFlow: 'row',
                    justifyContent: 'space-between',
                    width: '100%',
                    display: 'flex',
                    position: 'relative',
                  }}
                >
                  <div style={{ flexFlow: 'row', gap: 8, display: 'flex', position: 'relative' }}>
                    <p
                      style={{
                        fontFamily: '"Instrument Sans", sans-serif',
                        fontSize: 13,
                        fontWeight: 400,
                        lineHeight: '1em',
                        textAlign: 'center',
                        color: '#171713',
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

                  {/* Discount Badge */}
                  <div
                    style={{
                      backgroundColor: '#e8b015',
                      height: 'min-content',
                      overflow: 'clip',
                      flexFlow: 'column',
                      flex: 'none',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: 6,
                      width: 'min-content',
                      padding: 2,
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
                        color: '#171713',
                        margin: 0,
                      }}
                    >
                      {product.discount}% OFF
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
