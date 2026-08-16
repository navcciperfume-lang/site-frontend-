interface ProductDetailsSectionProps {
  scentFeel: string;
  description: string;
  notesDescription: string;
  productImage: string;
}

export function ProductDetailsSection({ scentFeel, description, notesDescription, productImage }: ProductDetailsSectionProps) {
  return (
    <div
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
      {/* Scent Feel Label */}
      <div
        style={{
          height: 'min-content',
          flexFlow: 'row',
          gap: 6,
          width: '100%',
          display: 'flex',
          position: 'relative',
        }}
      >
        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            letterSpacing: '0.14em',
            textAlign: 'center',
            textTransform: 'uppercase',
            color: '#cec3b4',
            margin: 0,
            width: '100%',
          }}
        >
          {scentFeel}
        </p>
      </div>

      {/* Description */}
      <div
        style={{
          height: 'min-content',
          flexFlow: 'row',
          gap: 6,
          width: '100%',
          display: 'flex',
          position: 'relative',
        }}
      >
        <p
          style={{
            fontFamily: '"Instrument Sans", sans-serif',
            fontSize: 14,
            letterSpacing: '0.07em',
            color: '#655e53',
            margin: 0,
            width: '100%',
            lineHeight: '1.6em',
          }}
        >
          {description}
        </p>
      </div>

      {/* Product Video */}
      <div
        style={{
          width: '100%',
          borderRadius: 0,
          overflow: 'hidden',
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            cursor: 'auto',
            width: '100%',
            height: '100%',
            borderRadius: 0,
            display: 'block',
            objectFit: 'cover',
            backgroundColor: 'rgba(0, 0, 0, 0)',
            objectPosition: '50% 50%',
          }}
        >
          <source src="https://framerusercontent.com/assets/iQQRxOYG80S159pyzSMm8zDSMeE.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
