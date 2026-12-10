import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PreviewVideo from "@/components/work/PreviewVideo";
import { getProject, groupLabel, projects } from "@/lib/projects";
import { clip } from "@/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: project.name,
    description: clip(project.summary),
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Alfirdaus Technologies" }],
      title: `${project.name} | Alfirdaus Technologies`,
      description: project.summary,
      url: `/work/${project.slug}`,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = projects
    .filter((p) => p.group === project.group && p.slug !== project.slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: `https://alfirdaus.com.ng/work/${project.slug}`,
    sameAs: project.url,
    creator: { "@id": "https://alfirdaus.com.ng/#organization" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="relative overflow-hidden border-b border-white/[0.08] pt-36 pb-14 sm:pt-44">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(60% 60% at 80% 0%, var(--gold-glow), transparent 70%)",
          }}
        />
        <div className="site-container rise-group relative">
          <Link href="/work" className="text-sm text-muted transition-colors hover:text-gold-light">
            ← All work
          </Link>

          <p className="eyebrow mt-8">{groupLabel(project.group)}</p>
          <h1 className="text-balance mt-3 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-6xl">
            {project.name}
          </h1>
          <p className="text-pretty mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-gold/50 bg-gold/[0.08] px-7 py-3 text-sm font-semibold text-gold-light transition-all duration-200 hover:border-gold/80 hover:bg-gold/[0.16]"
            >
              Visit live site ↗
            </a>
            {project.links?.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/[0.16] px-6 py-3 text-sm font-medium text-ivory hover:bg-white/[0.06]"
              >
                {l.label} ↗
              </a>
            ))}
            {project.status === "demo" && (
              <span className="rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory">
                Demonstration project
              </span>
            )}
            {project.is3d && (
              <span className="rounded-full border border-gold/40 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light">
                3D experience
              </span>
            )}
            {project.ai && (
              <span className="rounded-full border border-emerald-light/50 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-light">
                AI assistant
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="site-container grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-emerald-dark via-ink-raised to-ink">
            <div
              className="absolute inset-0 flex items-center justify-center text-8xl font-semibold text-white/[0.06]"
              aria-hidden="true"
            >
              {project.name.charAt(0)}
            </div>
            {project.video && <PreviewVideo slug={project.slug} />}
          </div>

          <div>
            <h2 className="eyebrow">What it does</h2>
            <ul className="mt-5 space-y-3">
              {project.capabilities.map((c) => (
                <li key={c} className="flex gap-3 text-sm leading-6 text-ivory/90">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-white/[0.08] py-16">
          <div className="site-container">
            <h2 className="eyebrow">More in {groupLabel(project.group)}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="block rounded-xl border border-white/[0.08] p-5 transition-colors hover:border-gold/40"
                  >
                    <p className="font-semibold text-ivory">{p.name}</p>
                    <p className="mt-1 text-sm text-muted">{p.short}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="border-t border-white/[0.08] py-20">
        <div className="site-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <h2 className="text-balance max-w-xl text-2xl font-semibold text-ivory sm:text-3xl">
            Want something like {project.name}?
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
