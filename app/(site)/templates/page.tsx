import { CatalogPage } from "@/components/site/catalog-page";
import { templateItems } from "@/lib/registry";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Templates",
  description:
    "Complete Next.js and React landing page templates from odiaui, including the Dunepay Fintech Landing, Splitly Landing, Axon Agents, and Ganesh Glass House templates.",
  path: "/templates",
  keywords: [
    "React templates",
    "Next.js landing page template",
    "Fintech landing template",
    "Splitly template",
    "Axon Agents template",
    "AI agent landing page",
    "Ganesh Glass House template",
    "Glass store website template",
    "odiaui templates",
  ],
});

export default function TemplatesPage() {
  return (
    <CatalogPage
      title="Templates"
      description="Complete multi-section pages built from odiaui blocks and components."
      path="/templates"
      items={templateItems}
    />
  );
}
