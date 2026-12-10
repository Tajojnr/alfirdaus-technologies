"use client";

import { useState } from "react";

/** Shows /public/founder/jauwad.jpg; falls back to a monogram if it is missing. */
export default function FounderPhoto() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-emerald-dark via-ink-raised to-ink shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/founder/jauwad.jpg"
          alt="Muhammad Jauwad Tajuddeen, founder of Alfirdaus Technologies"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      )}
      {failed && (
        <div
          className="absolute inset-0 flex items-center justify-center text-7xl font-light tracking-tight text-gold/70"
          aria-hidden="true"
        >
          MJ
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent" />
    </div>
  );
}
