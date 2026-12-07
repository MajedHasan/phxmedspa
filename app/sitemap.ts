import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { treatments } from "@/lib/treatments";

const lastModified = new Date("2026-12-08");

export default function sitemap(): MetadataRoute.Sitemap {
  const primary = [
    { path: "", priority: 1 },
    { path: "/treatments", priority: 0.9 },
    { path: "/results", priority: 0.8 },
    { path: "/lips-gallery", priority: 0.7 },
    { path: "/facial-filler-gallery", priority: 0.7 },
    { path: "/about", priority: 0.8 },
    { path: "/team", priority: 0.8 },
    { path: "/locations", priority: 0.8 },
    { path: "/miami", priority: 0.6 },
    { path: "/specials", priority: 0.7 },
    { path: "/financing", priority: 0.6 },
    { path: "/faq", priority: 0.7 },
    { path: "/contact", priority: 0.8 },
    { path: "/book-now", priority: 0.9 },
    { path: "/privacy", priority: 0.3 },
  ];

  return [
    ...primary.map((entry) => ({
      url: `${site.url}${entry.path}`,
      lastModified,
      changeFrequency:
        entry.path === "/specials" ? ("weekly" as const) : ("monthly" as const),
      priority: entry.priority,
    })),
    ...treatments.map((treatment) => ({
      url: `${site.url}${treatment.href}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
