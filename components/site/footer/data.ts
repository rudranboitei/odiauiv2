import { REPO_URL, SPONSOR_URL, X_URL } from "@/lib/seo";

export type FooterItem = {
  name: string;
  about?: string;
  href: string;
  external?: boolean;
};

export const footer = {
  about:
    "Crafted React components, tactile UI blocks, and kinetic text effects built with Tailwind CSS v4 and Motion.",
  timeZone: "Asia/Kolkata",
  /** The oversized signature behind the cat pile: the first letter uses the decorative serif. */
  wordmark: { initial: "o", rest: "diaui" },
  dropAgain: "Drop the cats again",
  toTop: "Back to top ↑",
  libraryTitle: "Library",
  library: [
    {
      name: "Components",
      about: "Copy-paste React components for modern interfaces",
      href: "/components",
    },
    {
      name: "Text Animations",
      about: "Kinetic type effects built with Motion",
      href: "/components?group=text",
    },
    {
      name: "Blocks",
      about: "Drop-in sections for landing pages and apps",
      href: "/blocks",
    },
    {
      name: "Templates",
      about: "Complete multi-section sites built on odiaui",
      href: "/templates",
    },
  ] satisfies FooterItem[],
  linksTitle: "Explore",
  links: [
    { name: "GitHub", href: REPO_URL, external: true },
    { name: "X / Twitter", href: X_URL, external: true },
    { name: "GitHub Sponsors", href: SPONSOR_URL, external: true },
    { name: "Logo Intro", href: "/docs/logo-intro" },
    { name: "Lanyard ID Card", href: "/docs/lanyard-id-card" },
    { name: "Magnetic Letters", href: "/docs/magnetic-letters" },
    { name: "MIT License", href: "/legal" },
    { name: "llms.txt", href: "/llms.txt", external: true },
    { name: "Sitemap", href: "/sitemap.xml", external: true },
  ] satisfies FooterItem[],
};

export type Coat = {
  name: string;
  fur: string;
  /** Muzzle and paws. */
  light: string;
  /** Stripes, patches and ear tips. */
  mark: string;
  eye: string;
  pattern: "stripes" | "patch" | "mask" | "plain";
};

export const coats: Coat[] = [
  { name: "Ginger", fur: "#f29b45", light: "#ffe4c2", mark: "#d4701f", eye: "#2a1a0c", pattern: "stripes" },
  { name: "Midnight", fur: "#34343c", light: "#55555f", mark: "#1d1d22", eye: "#ffd23f", pattern: "plain" },
  { name: "Snowy", fur: "#f4f1ea", light: "#ffffff", mark: "#d9d3c7", eye: "#2f7fd1", pattern: "plain" },
  { name: "Smoky", fur: "#9aa3af", light: "#e5e7eb", mark: "#6b7280", eye: "#1f2937", pattern: "stripes" },
  { name: "Calico", fur: "#fbf3e6", light: "#ffffff", mark: "#e0893a", eye: "#2a1a0c", pattern: "patch" },
  { name: "Cocoa", fur: "#ecd9bd", light: "#fff4e2", mark: "#6b4a37", eye: "#2563a8", pattern: "mask" },
];
