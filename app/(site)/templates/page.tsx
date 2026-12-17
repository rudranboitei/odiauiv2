import { CatalogPage } from "@/components/site/catalog-page";
import { templateItems } from "@/lib/registry";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Templates",
  description: "Full Next.js and React templates from odiaui, including the complete Dunepay Fintech Landing template.",
  path: "/templates",
  keywords: ["React templates", "Next.js templates", "fintech landing page", "odiaui templates"],
});

export default function TemplatesPage() {
  return (
    <>
      <CatalogPage
        title="Templates"
        description="Complete multi-section pages built from odiaui blocks and components."
        items={templateItems}
      />
      <div className="px-5 py-12 text-center text-xs text-muted sm:px-9">
        More templates are coming soon.
      </div>
    </>
  );
}
