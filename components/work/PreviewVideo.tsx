"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  slug: string;
  /** Play only while visible (cards) or loop continuously once visible (case study) */
  className?: string;
};

/**
 * 10-second silent preview. Lazy: nothing downloads until the card nears the
 * viewport, and it is skipped entirely for reduced-motion or Data Saver users.
 * If the file is missing, it quietly hides and the gradient backdrop shows.
 */
export default function PreviewVideo({ slug, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || failed) return;

    // Skip playback for reduced-motion or Data Saver users; the poster stays.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (reduced || nav.connection?.saveData) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (el.preload !== "auto") el.preload = "auto";
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "120px", threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [failed]);

  if (failed) return null;

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={`/work/${slug}-poster.webp`}
      onError={() => setFailed(true)}
      aria-hidden="true"
      tabIndex={-1}
      className={`h-full w-full object-cover ${className}`}
    >
      <source src={`/work/${slug}.mp4`} type="video/mp4" />
    </video>
  );
}
