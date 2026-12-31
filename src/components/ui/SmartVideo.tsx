import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  type MutableRefObject,
  type VideoHTMLAttributes,
} from 'react';

interface SmartVideoProps extends Omit<VideoHTMLAttributes<HTMLVideoElement>, 'src' | 'preload'> {
  src: string;
  poster?: string;
  preload?: 'none' | 'metadata' | 'auto';
  /** Viewport margin used to decide when the clip should be playing. */
  rootMargin?: string;
}

const GESTURE_EVENTS: (keyof WindowEventMap)[] = ['pointerdown', 'touchstart', 'keydown', 'scroll'];

/**
 * Muted, inline, looping background video that:
 *  - only plays while it is on screen (saves CPU/battery/decode during scroll),
 *  - pauses when the tab is hidden,
 *  - always plays regardless of `prefers-reduced-motion`: the clips are the
 *    content, and freezing them on the poster reads as "videos not playing",
 *  - retries play() when data is ready, when the tab becomes visible, and on
 *    the first user gesture if the browser blocked autoplay (iOS Low Power
 *    Mode / strict autoplay policies),
 *  - keeps the poster visible until the first frame is decoded (no black flash).
 */
export const SmartVideo = forwardRef<HTMLVideoElement, SmartVideoProps>(function SmartVideo(
  { src, poster, preload = 'metadata', rootMargin = '200px', className, style, ...rest },
  forwardedRef,
) {
  const innerRef = useRef<HTMLVideoElement | null>(null);
  // Start paused/out-of-view so below-the-fold clips do not start downloading
  // on page load; the IntersectionObserver below kicks them off on approach.
  const inView = useRef(false);

  const setRef = useCallback(
    (node: HTMLVideoElement | null) => {
      innerRef.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) (forwardedRef as MutableRefObject<HTMLVideoElement | null>).current = node;
    },
    [forwardedRef],
  );

  useEffect(() => {
    const video = innerRef.current;
    if (!video) return;

    // Some mobile browsers ignore the React attribute until the property is set.
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('muted', '');

    let gestureBound = false;
    const onGesture = () => {
      tryPlay();
    };
    const unbindGesture = () => {
      if (!gestureBound) return;
      gestureBound = false;
      GESTURE_EVENTS.forEach((eventName) => window.removeEventListener(eventName, onGesture, true));
    };
    const bindGesture = () => {
      if (gestureBound) return;
      gestureBound = true;
      GESTURE_EVENTS.forEach((eventName) =>
        window.addEventListener(eventName, onGesture, { capture: true, passive: true }),
      );
    };
    const tryPlay = () => {
      if (document.visibilityState === 'hidden') return;
      if (!inView.current) return;
      if (!video.paused) return;
      let promise: Promise<void> | undefined;
      try {
        promise = video.play();
      } catch {
        bindGesture();
        return;
      }
      if (promise && typeof promise.then === 'function') {
        promise
          .then(() => unbindGesture())
          .catch(() => {
            // Autoplay blocked (e.g. iOS Low Power Mode or a strict autoplay
            // policy). Start on the next user interaction instead of staying
            // frozen forever on the poster frame.
            bindGesture();
          });
      }
    };

    const tryPause = () => {
      if (!video.paused) video.pause();
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === 'undefined') {
      // Very old browsers: fall back to eager playback.
      inView.current = true;
      tryPlay();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          inView.current = entry.isIntersecting;
          if (entry.isIntersecting) tryPlay();
          else tryPause();
        },
        { rootMargin, threshold: 0.01 },
      );
      observer.observe(video);
    }

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') tryPause();
      else tryPlay();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onReady = () => tryPlay();
    video.addEventListener('canplay', onReady);
    video.addEventListener('loadeddata', onReady);
    video.addEventListener('playing', unbindGesture);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      video.removeEventListener('canplay', onReady);
      video.removeEventListener('loadeddata', onReady);
      video.removeEventListener('playing', unbindGesture);
      unbindGesture();
      tryPause();
    };
  }, [src, rootMargin]);

  return (
    <video
      ref={setRef}
      src={src}
      poster={poster}
      preload={preload}
      autoPlay
      muted
      playsInline
      loop
      className={className}
      style={style}
      {...rest}
    />
  );
});
