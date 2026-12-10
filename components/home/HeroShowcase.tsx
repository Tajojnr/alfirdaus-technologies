import Link from "next/link";
import PreviewVideo from "@/components/work/PreviewVideo";
import { getProject } from "@/lib/projects";

const SLUGS = ["md-cars", "as-salafi-gadgets", "emkvy"];

export default function HeroShowcase() {
  const items = SLUGS.map((s) => getProject(s)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p),
  );

  return (
    <ul className="-mx-4 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:mt-20 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
      {items.map((p) => (
        <li key={p.slug} className="w-[80%] shrink-0 snap-center md:w-auto">
          <Link
            href={`/work/${p.slug}`}
            className="group card-lift block overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-soft"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-ink-raised">
              <div
                className="media-zoom absolute inset-0 flex items-center justify-center text-6xl font-light text-white/[0.06]"
                aria-hidden="true"
              >
                {p.name.charAt(0)}
              </div>
              {p.video && <PreviewVideo slug={p.slug} className="media-zoom" />}
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <p className="text-sm font-semibold text-ivory">{p.name}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{p.short}</p>
              </div>
              <span
                aria-hidden="true"
                className="text-gold transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
