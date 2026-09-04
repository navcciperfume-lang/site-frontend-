import { useState, useEffect, useRef } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleEnd = () => {
    setFading(true);
    setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = '';
      onComplete();
    }, 600);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: '#fafafa',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.6s ease',
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onEnded={handleEnd}
        style={{
          maxWidth: '60vw',
          maxHeight: '60vh',
          width: 'auto',
          height: 'auto',
        }}
        className="splash-video"
      >
        <source src="/videos/cat_loader_1080p.webm" type="video/webm" />
        <source src="/videos/cat_loader_2x_1440p.mp4" type="video/mp4" />
      </video>
      <style>{`
        @media (max-width: 809.98px) {
          .splash-video {
            max-width: 80vw !important;
            max-height: 50vh !important;
          }
        }
      `}</style>
    </div>
  );
}
