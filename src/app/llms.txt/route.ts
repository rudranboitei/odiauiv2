import { items } from "@/registry/items";
import { site } from "@/lib/config";

export const dynamic = "force-static";

/** Plain-text index for LLM crawlers and agents. */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Install",
    `Any item installs with: bunx --bun shadcn@latest add ${site.origin}/r/<name>.json`,
    `Registry index: ${site.origin}/r/registry.json`,
    "",
    "## Components",
    ...items.map((i) => `- [${i.title}](${site.origin}${i.kind === "block" ? "/blocks/" : "/ui/"}${i.name}): ${i.description}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
