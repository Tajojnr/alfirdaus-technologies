import type { Metadata } from "next";
import Link from "next/link";
import WorkGrid from "@/components/work/WorkGrid";
import { liveCount, projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore live websites, 3D experiences, online stores and management systems built by Alfirdaus Technologies.",
  alternates: { canonical: "/work" },
  openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
    title: "Our Work | Alfirdaus Technologies",
    description:
      "Live websites, 3D experiences, online stores and management systems built by Alfirdaus Technologies.",
    url: "/work",
  },
};

export default function WorkPage() {
  const threeD = projects.filter((p) => p.is3d).length;
  const ai = projects.filter((p) => p.ai).length;

  const stats = [
    { value: `${liveCount}`, label: "Live projects" },
    { value: `${threeD}`, label: "3D experiences" },
    { value: `${ai}`, label: "With AI assistants" },
  ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-36 pb-16 sm:pt-44">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(60% 60% at 70% 0%, var(--gold-glow), transparent 70%), radial-gradient(50% 60% at 0% 100%, var(--emerald-glow), transparent 70%)",
          }}
        />
        <div className="site-container rise-group relative">
          <p className="eyebrow">Selected work</p>
          <h1 className="text-balance mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-6xl">
            Built to be <span className="gold-text">seen</span>, used and trusted.
          </h1>
          <p className="text-pretty mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Every project below is a real, working build. Open any one to see
            what it does and visit the live site.
          </p>

          <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-6">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-xs uppercase tracking-[0.14em] text-muted">
                  {s.label}
                </dt>
                <dd className="mt-1 text-3xl font-semibold text-ivory">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container">
          <WorkGrid />

          <p className="mt-12 text-sm leading-6 text-muted">
            Some systems we have built for schools are private, and we do not
            show their data or dashboards. Projects marked Demo are
            demonstrations, not deployed client systems.
          </p>
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-20">
        <div className="site-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="text-balance max-w-xl text-2xl font-semibold text-ivory sm:text-3xl">
            Have something in mind? Let us build it properly.
          </h2>
          <Link
            href="/contact"
            className="rounded-full border border-gold/50 bg-gold/[0.08] px-7 py-3 text-sm font-semibold text-gold-light transition-all duration-200 hover:border-gold/80 hover:bg-gold/[0.16]"
          >
            Start a project
          </Link>
        </div>
      </section>
    </>
  );
}
