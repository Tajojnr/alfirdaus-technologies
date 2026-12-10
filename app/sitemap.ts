import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";

const baseUrl = "https://alfirdaus.com.ng";

// Update this date only when the /work section content actually changes.
const WORK_UPDATED = new Date("2026-12-07");

const routes = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/solutions", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products/hifz", changeFrequency: "monthly", priority: 0.9 },
  { path: "/products/eduhire", changeFrequency: "monthly", priority: 0.8 },
  { path: "/products/jamb-forge", changeFrequency: "weekly", priority: 0.8 },
  { path: "/solutions/school-websites", changeFrequency: "monthly", priority: 0.8 },
  { path: "/solutions/custom-software", changeFrequency: "monthly", priority: 0.8 },
  { path: "/solutions/scholar-websites", changeFrequency: "monthly", priority: 0.8 },
  { path: "/our-story", changeFrequency: "yearly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.6 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const existing = routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const added = [
    { path: "/products/sms", priority: 0.9 },
    { path: "/solutions/flagship-websites", priority: 0.8 },
    { path: "/founder", priority: 0.7 },
  ].map((r) => ({
    url: `${baseUrl}${r.path}`,
    lastModified: WORK_UPDATED,
    changeFrequency: "monthly" as const,
    priority: r.priority,
  }));

  const work = [
    {
      url: `${baseUrl}/work`,
      lastModified: WORK_UPDATED,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    ...projects.map((p) => ({
      url: `${baseUrl}/work/${p.slug}`,
      lastModified: WORK_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  return [...existing, ...added, ...work];
}
