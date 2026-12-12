import { categories, items, hrefOf } from "@/lib/registry";
import { SidebarView } from "./sidebar-view";

export function DocsSidebar({ current }: { current?: string }) {
  const groups = categories
    .map((c) => ({ title: c, links: items.filter((i) => i.category === c).map((i) => ({ name: i.name, title: i.title, href: hrefOf(i) })) }))
    .filter((g) => g.links.length);
  return <SidebarView groups={groups} current={current} />;
}
