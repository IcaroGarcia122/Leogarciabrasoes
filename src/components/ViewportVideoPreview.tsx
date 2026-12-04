import React, { useEffect, useRef, useState } from 'react';

interface ViewportVideoPreviewProps {
  src: string;
  fallbackSrc?: string;
  poster: string;
  className?: string;
}

/**
 * Loads the lightweight muted preview clip only when scrolled near the viewport
 * and pauses playback automatically when scrolled out of view.
 */
export function ViewportVideoPreview({
  src,
  fallbackSrc,
  poster,
  className = '',
}: ViewportVideoPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setShouldLoad(true);
          if (el.readyState >= 2) {
            el.play().catch(() => {});
          }
        } else if (!el.paused) {
          el.pause();
        }
      },
      { rootMargin: '260px 0px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!shouldLoad || !el) return;
    el.load();
    el.play().catch(() => {});
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      loop
      muted
      playsInline
      autoPlay={shouldLoad}
      preload={shouldLoad ? 'metadata' : 'none'}
      poster={poster}
      className={className}
    >
      {shouldLoad && <source src={src} type="video/mp4" />}
      {shouldLoad && fallbackSrc && <source src={fallbackSrc} type="video/mp4" />}
    </video>
  );
}
