import type { Metadata } from "next";

export const SITE_URL = "https://odiaui.xyz";
export const SITE_NAME = "odiaui";
export const SITE_TITLE = "odiaui — Crafted React components & UI blocks";
export const SITE_DESCRIPTION =
  "Crafted React components, interactive UI blocks, and full-page templates built on the shadcn registry with Tailwind CSS v4 and Motion by @rudranboitei.";
export const TWITTER_HANDLE = "@rudranboitei";
export const X_URL = "https://x.com/rudranboitei";
export const AUTHOR_NAME = "Rudran Boitei";
export const AUTHOR_URL = "https://github.com/rudranboitei";
export const REPO_URL = "https://github.com/rudranboitei/odiauiv2";
export const SPONSOR_URL = "https://github.com/sponsors/rudranboitei";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "odiaui — Crafted React components & UI blocks",
};

export const TWITTER_IMAGE = {
  url: "/twitter-image.png",
  width: 1200,
  height: 600,
  alt: "odiaui — Crafted React components & UI blocks",
};

const DEFAULT_KEYWORDS = [
  "odiaui",
  "React components",
  "UI blocks",
  "React templates",
  "shadcn registry",
  "Tailwind CSS v4",
  "Motion components",
  "Next.js UI library",
  "animated React components",
];

/** Builds consistent page-level SEO, Open Graph, Twitter, and canonical metadata. */
export function createMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "/",
  keywords = [],
  type = "website",
}: {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : SITE_TITLE;
  const canonicalUrl = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const mergedKeywords = Array.from(new Set([...keywords, ...DEFAULT_KEYWORDS]));

  return {
    ...(title ? { title } : {}),
    description,
    keywords: mergedKeywords,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type,
      locale: "en_US",
      siteName: SITE_NAME,
      url: canonicalUrl,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title: fullTitle,
      description,
      images: [TWITTER_IMAGE],
    },
  };
}
