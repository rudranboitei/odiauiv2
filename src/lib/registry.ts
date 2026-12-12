import { readFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/lib/config";
import { items, categories, type Item } from "@/registry/items";

export { items, categories };
export type { Item };

export const getItem = (name: string) => items.find((i) => i.name === name);

export const hrefOf = (i: Pick<Item, "name" | "kind">) => (i.kind === "block" ? `/blocks/${i.name}` : `/ui/${i.name}`);

export function getSource(kind: "ui" | "examples", name: string) {
  const dir = kind === "ui" && getItem(name)?.kind === "block" ? "blocks" : kind;
  return readFileSync(join(process.cwd(), "src/registry", dir, `${name}.tsx`), "utf8");
}

export function neighbors(name: string) {
  const idx = items.findIndex((i) => i.name === name);
  return { prev: items[idx - 1] ?? null, next: items[idx + 1] ?? null };
}

export function related(item: Item, n = 3) {
  return items.filter((i) => i.kind === item.kind && i.category === item.category && i.name !== item.name).concat(items.filter((i) => i.category !== item.category && i.name !== item.name)).slice(0, n);
}

export function installCommand(name: string, pm: "bun" | "pnpm" | "npm" | "yarn" = "bun") {
  const pro = getItem(name)?.tier === "pro";
  const url = pro ? `@odiaui/${name}` : `${site.origin}/r/${name}.json`;
  const runner = { bun: "bunx --bun", pnpm: "pnpm dlx", npm: "npx", yarn: "yarn dlx" }[pm];
  return `${runner} shadcn@latest add ${url}`;
}

/** components.json snippet buyers add once to install Pro items. */
export const proRegistryConfig = `{
  "registries": {
    "@odiaui": {
      "url": "${site.origin}/r/{name}.json",
      "headers": { "Authorization": "Bearer \${ODIAUI_LICENSE_KEY}" }
    }
  }
}`;
