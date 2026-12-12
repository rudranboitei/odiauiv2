/** Single source of truth for the site. Override the origin with NEXT_PUBLIC_ORIGIN. */
const origin = (process.env.NEXT_PUBLIC_ORIGIN ?? "https://odiaui.xyz").replace(/\/$/, "");

export const site = {
  name: "odiaui",
  origin,
  tagline: "Base UI components, sections and blocks you install with one command",
  description:
    "odiaui is an open component registry built on Base UI. Browse accessible React components, copy the source, or install any item into your Next.js project with the shadcn CLI.",
  keywords: [
    "odiaui", "Base UI", "shadcn registry", "React components", "Next.js components", "Tailwind CSS v4",
    "UI library", "shadcn/ui alternative", "accessible components", "copy paste components", "UI blocks",
  ],
  twitter: process.env.NEXT_PUBLIC_TWITTER ?? "",
  github: process.env.NEXT_PUBLIC_GITHUB ?? "",
  nav: [
    { label: "UI", href: "/ui" },
    { label: "Blocks", href: "/blocks" },
    { label: "Icons", href: "https://icons.odiaui.xyz", external: true },
    { label: "Templates", href: "/templates" },
    { label: "MCP", href: "/mcp" },
  ] as { label: string; href: string; external?: boolean }[],
  /** Set NEXT_PUBLIC_PROMO_ENDS (ISO date) to show the countdown bar. Hidden when unset. */
  promoEndsAt: process.env.NEXT_PUBLIC_PROMO_ENDS ?? "",
};

export const absoluteUrl = (path = "/") => `${origin}${path.startsWith("/") ? path : `/${path}`}`;
