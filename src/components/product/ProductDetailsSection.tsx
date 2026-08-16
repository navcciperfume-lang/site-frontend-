interface ProductDetailsSectionProps {
  scentFeel: string;
  description: string;
}

export function ProductDetailsSection({ scentFeel, description }: ProductDetailsSectionProps) {
  return (
    <div
      className="product-details-inner"
      style={{
        height: 'min-content',
        overflow: 'clip',
        flexFlow: 'column',
        flex: '1 0 0',
        alignItems: 'center',
        gap: 24,
        width: '100%',
        padding: '0 16px',
        display: 'flex',
        position: 'relative',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ height: 'min-content', flexFlow: 'row', gap: 6, width: '100%', display: 'flex', position: 'relative' }}>
        <p
          className="product-details-tagline"
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: '0.2em',
            textAlign: 'center',
            textTransform: 'uppercase',
            color: '#a1968a',
            margin: 0,
            width: '100%',
          }}
        >
          {scentFeel}
        </p>
      </div>

      <div style={{ height: 'min-content', flexFlow: 'row', gap: 6, width: '100%', display: 'flex', position: 'relative' }}>
        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 14,
            letterSpacing: '0.01em',
            color: '#655e53',
            margin: 0,
            width: '100%',
            lineHeight: '1.65em',
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
