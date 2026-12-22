"use client";

import { useEffect, useRef } from "react";

/**
 * Sessiz döngü video: ekrana girince indirilir ve oynar, çıkınca durur.
 * O ana kadar yalnızca poster yüklenir.
 */
export function InViewVideo({
  className,
  src,
  poster,
  label,
}: {
  className: string;
  src: string;
  poster: string;
  label: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = false;
    let mayAutoplay = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inView) {
          inView = true;
          // Oynatma engellenirse poster ve kontroller kalır.
          if (mayAutoplay) video.play().catch(() => {});
        } else if (!entry.isIntersecting && inView) {
          inView = false;
          // Ziyaretçi durdurduysa geri dönünce kendiliğinden başlatma.
          mayAutoplay = !video.paused;
          // Sesi açtıysa dinlemeye devam edebilsin.
          if (video.muted) video.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      controls
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
