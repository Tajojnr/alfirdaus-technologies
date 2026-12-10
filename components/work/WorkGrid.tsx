"use client";

import Link from "next/link";
import { useMemo, useState, type CSSProperties } from "react";
import PreviewVideo from "@/components/work/PreviewVideo";
import {
  GROUPS,
  groupLabel,
  projects,
  type ProjectGroup,
} from "@/lib/projects";

type Filter = "all" | ProjectGroup;

export default function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.group === filter)),
    [filter],
  );

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All work", count: projects.length },
    ...GROUPS.map((g) => ({
      id: g.id as Filter,
      label: g.label,
      count: projects.filter((p) => p.group === g.id).length,
    })),
  ];

  return (
    <div>
      <div
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        role="group"
        aria-label="Filter projects"
      >
        {tabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              aria-pressed={active}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm ${
                active
                  ? "border-gold/60 bg-gold/[0.12] text-gold-light"
                  : "border-white/10 text-muted hover:border-white/25 hover:text-ivory"
              }`}
            >
              {tab.label}
              <span className="ml-2 text-xs opacity-60">{tab.count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => (
          <li
            key={`${filter}-${p.slug}`}
            className="card-in"
            style={{ "--d": `${Math.min(i, 10) * 35}ms` } as CSSProperties}
          >
            <Link
              href={`/work/${p.slug}`}
              className="group card-lift block overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-soft"
            >
              <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-emerald-dark via-ink-raised to-ink">
                <div
                  className="media-zoom absolute inset-0 flex items-center justify-center text-5xl font-semibold text-white/[0.06]"
                  aria-hidden="true"
                >
                  {p.name.charAt(0)}
                </div>

                {p.video && <PreviewVideo slug={p.slug} className="media-zoom" />}

                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" />

                <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                  {p.status === "demo" && (
                    <span className="rounded-full border border-white/20 bg-ink/70 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-ivory backdrop-blur">
                      Demo
                    </span>
                  )}
                  {p.is3d && (
                    <span className="rounded-full border border-gold/40 bg-ink/70 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-gold-light backdrop-blur">
                      3D
                    </span>
                  )}
                  {p.ai && (
                    <span className="rounded-full border border-emerald-light/50 bg-ink/70 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-emerald-light backdrop-blur">
                      AI assistant
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5">
                <p className="eyebrow">{groupLabel(p.group)}</p>
                <h3 className="mt-2 text-lg font-semibold text-ivory">{p.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{p.short}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold-light">
                  View project
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
