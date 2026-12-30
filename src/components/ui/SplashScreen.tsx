import { useState, useEffect, useRef, useCallback } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

/** Hard cap so a slow, blocked or failed intro video can never trap the page. */
const SPLASH_MAX_MS = 4500;
const FADE_MS = 450;

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const videoRef = useRef<HTMLVideoElement>(null);
  const finishedRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFading(true);
    fadeTimerRef.current = window.setTimeout(() => {
      fadeTimerRef.current = null;
      setVisible(false);
      document.body.style.overflow = '';
      onComplete();
    }, FADE_MS);
  }, [onComplete]);

  useEffect(() => {
    finishedRef.current = false;

    // Never delay people who ask for reduced motion.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return () => {
        if (fadeTimerRef.current) window.clearTimeout(fadeTimerRef.current);
      };
    }

    document.body.style.overflow = 'hidden';
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        // Autoplay blocked (low-power mode, data saver): skip the intro instead of freezing.
        playPromise.catch(() => finish());
      }
    }

    const maxTimer = window.setTimeout(finish, SPLASH_MAX_MS);
    return () => {
      window.clearTimeout(maxTimer);
      if (fadeTimerRef.current) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      document.body.style.overflow = '';
    };
  }, [finish]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'linear-gradient(135deg, #E3E3E3 0%, #E1E1E1 50%, #DEDEDE 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fading ? 0 : 1,
        transition: `opacity ${FADE_MS}ms ease`,
        pointerEvents: fading ? 'none' : 'auto',
      }}
    >
      {!reducedMotion && (
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          preload="auto"
          poster="/videos/posters/splash.webp"
          onEnded={finish}
          onError={finish}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
          className="splash-video"
        >
          <source src="/videos/cat_loader_2x_1440p.mp4?v=2" type="video/mp4" />
        </video>
      )}
    </div>
  );
}
