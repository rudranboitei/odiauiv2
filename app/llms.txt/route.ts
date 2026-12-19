import { blockItems, componentItems, templateItems } from "@/lib/registry";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const formatGroup = (title: string, list: typeof componentItems) =>
    [
      `## ${title}`,
      ...list.map(
        (item) =>
          `- [${item.title}](${SITE_URL}/docs/${item.slug}): ${item.text} (CLI: \`npx shadcn@latest add ${SITE_URL}/r/${item.slug}.json\`)`,
      ),
    ].join("\n");

  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `- [Home](${SITE_URL}/)`,
    `- [Installation](${SITE_URL}/docs/installation)`,
    `- [Components](${SITE_URL}/components)`,
    `- [Blocks](${SITE_URL}/blocks)`,
    `- [Templates](${SITE_URL}/templates)`,
    "",
    formatGroup("Components", componentItems),
    "",
    formatGroup("Blocks", blockItems),
    "",
    formatGroup("Templates", templateItems),
    "",
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
