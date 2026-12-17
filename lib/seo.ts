import type { Metadata } from "next";

export const SITE_URL = "https://odiaui.xyz";
export const SITE_NAME = "odiaui";
export const SITE_TITLE = "odiaui — Copy-paste React components & UI blocks";
export const SITE_DESCRIPTION =
  "Copy-paste React components and full-section UI blocks built on the shadcn registry by @rudranboitei. Free to install via CLI or copy directly into your project.";
export const TWITTER_HANDLE = "@rudranboitei";
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "odiaui — Copy-paste React components & UI blocks",
};

/** Builds consistent page-level SEO, Open Graph, Twitter, and canonical metadata. */
export function createMetadata({
  title,
  description = SITE_DESCRIPTION,
  path = "/",
  keywords = [],
}: {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : SITE_TITLE;

  return {
    ...(title ? { title } : {}),
    description,
    ...(keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url: path,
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
      images: [OG_IMAGE.url],
    },
  };
}
