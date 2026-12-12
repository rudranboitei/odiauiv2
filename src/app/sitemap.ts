import type { MetadataRoute } from "next";
import { items } from "@/registry/items";
import { hrefOf } from "@/lib/registry";
import { absoluteUrl } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absoluteUrl("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/ui"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/blocks"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    ...items.map((i) => ({ url: absoluteUrl(hrefOf(i)), lastModified: new Date(i.added), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
