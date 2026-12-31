import { blockItems, componentItems, templateItems, type Item } from "./registry";

export const NEW_SLUGS = new Set([
  "ai-chat-input",
  "lanyard-id-card",
  "invoice-printer",
  "eraser-wrap",
  "magnetic-letters",
  "liquid-morph",
  "axon-agents",
  "ganesh-glass-house",
]);

const AI_CHAT_SLUGS = new Set([
  "ai-chat-input",
  "message",
  "bubble",
  "chat-message",
  "attachment",
  "prompt-input",
  "suggestion",
  "chat-code-block",
  "message-scroller",
  "marker",
  "reasoning",
  "tool",
  "markdown",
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

const aiChatItems = componentItems.filter((item) => AI_CHAT_SLUGS.has(item.slug));
const textAnimationItems = componentItems.filter((item) => TEXT_ANIMATION_SLUGS.has(item.slug));
const coreComponentItems = componentItems.filter(
  (item) => !AI_CHAT_SLUGS.has(item.slug) && !TEXT_ANIMATION_SLUGS.has(item.slug),
);

export type NavGroup = {
  title: string;
  href: string;
  iconKey: "components" | "ai" | "text" | "blocks" | "templates";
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
    title: "AI & Chat",
    href: "/components?group=ai",
    iconKey: "ai",
    links: toLinks(aiChatItems),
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
