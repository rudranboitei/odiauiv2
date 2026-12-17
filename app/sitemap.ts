import type { MetadataRoute } from "next";
import { items } from "@/lib/registry";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-17");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/components`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/blocks`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/templates`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/docs/installation`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];

  const docRoutes: MetadataRoute.Sitemap = items.map((item) => ({
    url: `${SITE_URL}/docs/${item.slug}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...docRoutes];
}
