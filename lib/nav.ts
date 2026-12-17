import { blockItems, componentItems, templateItems } from "./registry";

export const nav = [
  {
    title: "Components",
    href: "/components",
    links: componentItems.map((item) => ({ title: item.title, href: `/docs/${item.slug}` })),
  },
  {
    title: "Blocks",
    href: "/blocks",
    links: blockItems.map((item) => ({ title: item.title, href: `/docs/${item.slug}` })),
  },
  {
    title: "Templates",
    href: "/templates",
    links:
      templateItems.length > 0
        ? templateItems.map((item) => ({ title: item.title, href: `/docs/${item.slug}` }))
        : [{ title: "Coming soon", href: "/templates" }],
  },
];
