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

/**
 * Muted, inline, looping background video that:
 *  - only plays while it is on screen (saves CPU/battery/decode during scroll),
 *  - pauses when the tab is hidden,
 *  - respects prefers-reduced-motion (shows the poster instead),
 *  - retries play() once data is ready (fixes autoplay races that leave a
 *    video frozen on its first frame),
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

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const tryPlay = () => {
      if (motionQuery.matches) return;
      if (document.visibilityState === 'hidden') return;
      if (!inView.current) return;
      if (!video.paused) return;
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') promise.catch(() => {});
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

    const onMotionChange = () => {
      if (motionQuery.matches) tryPause();
      else tryPlay();
    };
    motionQuery.addEventListener?.('change', onMotionChange);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      video.removeEventListener('canplay', onReady);
      video.removeEventListener('loadeddata', onReady);
      motionQuery.removeEventListener?.('change', onMotionChange);
      tryPause();
    };
  }, [src, rootMargin]);

  return (
    <video
      ref={setRef}
      src={src}
      poster={poster}
      preload={preload}
      muted
      playsInline
      loop
      className={className}
      style={style}
      {...rest}
    />
  );
});
