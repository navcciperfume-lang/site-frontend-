import { useState, useEffect, useCallback } from 'react';
import { useSiteConfig } from '../../hooks/useSiteConfig';

const LeftArrow = () => (
  <svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 32, height: 32 }}>
    <path
      d="M 6 12 L 0 6 L 6 0"
      fill="transparent"
      height="12px"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      strokeWidth="2.5"
      stroke="#171713"
      transform="translate(9 6)"
      width="6px"
    />
  </svg>
);

const RightArrow = () => (
  <svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ width: 32, height: 32 }}>
    <path
      d="M 0 12 L 6 6 L 0 0"
      fill="transparent"
      height="12px"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      strokeWidth="2.5"
      stroke="#171713"
      transform="translate(9 6)"
      width="6px"
    />
  </svg>
);

export function HeroCarousel() {
  const config = useSiteConfig();
  const [current, setCurrent] = useState(0);
  const totalSlides = 4;

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % totalSlides);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div
      style={{
        width: '100%',
        height: '90vh',
        position: 'relative',
      }}
    >
      {/* Carousel */}
      <div
        style={{
          backgroundColor: 'rgb(255, 255, 255)',
          height: '100%',
          width: '100%',
          overflow: 'clip',
          display: 'flex',
          flexFlow: 'column',
          alignItems: 'center',
          gap: 6,
          position: 'relative',
        }}
      >
        {/* Progress dots - absolute bottom right */}
        <div
          style={{
            display: 'flex',
            flexFlow: 'row',
            alignItems: 'center',
            gap: 2,
            position: 'absolute',
            bottom: 32,
            right: 32,
            zIndex: 1,
          }}
        >
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              style={{
                height: 4,
                width: i === current ? 48 : 8,
                backgroundColor: 'rgb(255, 255, 255)',
                borderRadius: 2,
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'width 0.3s ease',
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Slide viewport with inset box-shadow */}
        <div
          style={{
            height: '1px',
            overflow: 'clip',
            flexFlow: 'row',
            flex: '1 0 0',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            boxShadow: 'inset 0px 0.6021873017743928px 0.6021873017743928px -1.25px rgba(0, 0, 0, 0.18), inset 0px 2.288533303243457px 2.288533303243457px -2.5px rgba(0, 0, 0, 0.16), inset 0px 10px 10px -3.75px rgba(0, 0, 0, 0.06)',
          }}
        >
          {/* Video */}
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{
              cursor: 'auto',
              width: '100%',
              height: '100%',
              borderRadius: '0px',
              display: 'block',
              objectFit: 'cover',
              backgroundColor: 'rgba(0, 0, 0, 0)',
              objectPosition: '50% 50%',
            }}
          >
            <source src={config.heroVideo} type="video/mp4" />
          </video>
        </div>

        {/* Left arrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'absolute',
            top: '50%',
            left: 16,
            transform: 'translateY(-50%)',
            cursor: 'pointer',
            zIndex: 1,
            overflow: 'visible',
          }}
          onClick={prev}
          role="button"
          tabIndex={0}
          aria-label="Previous slide"
        >
          <LeftArrow />
        </div>

        {/* Right arrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'absolute',
            top: '50%',
            right: 16,
            transform: 'translateY(-50%)',
            cursor: 'pointer',
            zIndex: 1,
            overflow: 'visible',
          }}
          onClick={next}
          role="button"
          tabIndex={0}
          aria-label="Next slide"
        >
          <RightArrow />
        </div>
      </div>
    </div>
  );
}
