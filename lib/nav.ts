import { blockItems, componentItems, templateItems, type Item } from "./registry";

export const NEW_SLUGS = new Set([
  "signature-preloader",
  "hover-select",
  "word-reveal",
  "text-reveal-scroll",
  "bottom-nav",
  "odaiui-gallery",
  "gravity-play",
  "before-after-slider",
  "dynamic-navbar",
  "infinite-gallery",
  "lanyard-id-card",
  "invoice-printer",
  "eraser-wrap",
  "magnetic-letters",
  "liquid-morph",
  "axon-agents",
  "ganesh-glass-house",
]);

const TEXT_ANIMATION_SLUGS = new Set([
  "depth-reveal",
  "glyph-cascade",
  "glyph-shuffle",
  "kinetic-type",
  "line-cascade",
  "liquid-morph",
  "magnetic-letters",
  "perspective-flip",
  "pixel-dissolve",
]);

function toLinks(list: Item[]) {
  return list.map((item) => ({
    title: item.title,
    href: `/docs/${item.slug}`,
    slug: item.slug,
  }));
}

const textAnimationItems = componentItems.filter((item) => TEXT_ANIMATION_SLUGS.has(item.slug));
const coreComponentItems = componentItems.filter((item) => !TEXT_ANIMATION_SLUGS.has(item.slug));

export type NavGroup = {
  title: string;
  href: string;
  iconKey: "components" | "text" | "blocks" | "templates";
  links: { title: string; href: string; slug: string }[];
};

export const nav: NavGroup[] = [
  {
    title: "Components",
    href: "/components",
    iconKey: "components",
    links: toLinks(coreComponentItems),
  },
  {
    title: "Text Animations",
    href: "/components?group=text",
    iconKey: "text",
    links: toLinks(textAnimationItems),
  },
  {
    title: "Blocks",
    href: "/blocks",
    iconKey: "blocks",
    links: toLinks(blockItems),
  },
  {
    title: "Templates",
    href: "/templates",
    iconKey: "templates",
    links: toLinks(templateItems),
  },
];
