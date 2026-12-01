'use client';

import { useEffect, useRef, useState } from 'react';
import { videoPoster } from '@/lib/media';

interface AutoVideoProps {
  /** One or more clips. With several, they play one after another and loop. */
  sources: string[];
  className?: string;
  style?: React.CSSProperties;
  /** Start downloading immediately (use for the first screen only). */
  eager?: boolean;
  /** Externally paused, e.g. by a play/pause button. */
  paused?: boolean;
}

/**
 * Muted background video that actually autoplays.
 *
 * React does not render the `muted` attribute in server HTML, so browsers refuse
 * to autoplay and the video sits frozen. We set `muted` on the element and call
 * play() ourselves. Off-screen videos are paused and, unless `eager`, not
 * downloaded until they come near the viewport, so pages stay light.
 */
export function AutoVideo({ sources, className, style, eager = false, paused = false }: AutoVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(eager);
  const [nearby, setNearby] = useState(eager);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setNearby(true);
      },
      { rootMargin: '200px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !nearby) return;
    el.muted = true;
    if (visible && !paused) el.play().catch(() => {});
    else el.pause();
  }, [visible, paused, nearby, index]);

  const multiple = sources.length > 1;

  return (
    <video
      ref={ref}
      src={nearby ? sources[index] : undefined}
      className={className}
      style={style}
      poster={videoPoster(sources[0])}
      muted
      playsInline
      loop={!multiple}
      preload={eager ? 'auto' : 'none'}
      onEnded={multiple ? () => setIndex((i) => (i + 1) % sources.length) : undefined}
      aria-hidden="true"
    />
  );
}
