import Link from "next/link";
import GalleryGrid from "@/components/home/GalleryGrid";
import { photos } from "@/lib/gallery";

type Props = {
  /** Show only the first N photos and link to the full gallery */
  limit?: number;
};

export default function GallerySection({ limit }: Props) {
  if (photos.length === 0) return null;

  const shown = limit ? photos.slice(0, limit) : photos;

  return (
    <section id="gallery" className="border-b border-white/[0.08]">
      <div className="site-container section-space">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Inside Alfirdaus</p>
            <h2 className="text-balance mt-4 max-w-2xl text-[clamp(2rem,4vw,3.6rem)] font-light leading-[1.08] tracking-[-0.04em] text-ivory">
              The people and places behind the work.
            </h2>
            <p className="text-pretty mt-5 max-w-xl text-sm leading-7 text-muted">
              From our headquarters to meetings with Qur&apos;an teachers, this
              is where the systems you see are shaped.
            </p>
          </div>
          {limit && photos.length > limit && (
            <Link
              href="/our-story#gallery"
              className="text-sm font-medium text-gold-light transition-colors hover:text-[#f3cf78]"
            >
              See the full gallery →
            </Link>
          )}
        </div>

        <div className="mt-12">
          <GalleryGrid photos={shown} />
        </div>
      </div>
    </section>
  );
}
