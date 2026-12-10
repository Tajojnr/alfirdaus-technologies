"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import type { Photo } from "@/lib/gallery";

export default function GalleryGrid({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) dialog.close();
    document.body.style.overflow = active !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  const step = (dir: 1 | -1) =>
    setActive((i) =>
      i === null ? i : (i + dir + photos.length) % photos.length,
    );

  const current = active !== null ? photos[active] : null;

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {photos.map((p, i) => (
          <Reveal
            as="li"
            key={p.id}
            delay={(i % 3) * 80}
            className="mb-4 break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${p.kind === "video" ? "Play video" : "View photo"}: ${p.caption}`}
              className="group card-lift relative block w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-soft text-left"
              style={{ aspectRatio: `${p.w} / ${p.h}` }}
            >
              <Image
                src={p.poster}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="media-zoom object-cover"
              />
              {p.kind === "video" && (
                <span
                  className="pointer-events-none absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/45 pl-1 text-xl text-ivory backdrop-blur"
                  aria-hidden="true"
                >
                  ▶
                </span>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent px-5 pb-4 pt-16">
                <p className="text-sm font-medium text-ivory">{p.caption}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActive(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label="Photo viewer"
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 text-ivory backdrop:bg-black/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-4 py-6">
            <div className="relative h-[78vh] w-full max-w-5xl">
              {current.kind === "video" ? (
                <video
                  key={current.id}
                  src={current.src}
                  poster={current.poster}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                />
              ) : (
                <Image
                  key={current.id}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              )}
            </div>
            <p className="text-center text-sm text-white/80">{current.caption}</p>

            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-lg"
            >
              ✕
            </button>
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-lg"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/40 text-lg"
                >
                  →
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
