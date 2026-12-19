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
      <div className="mt-6 rounded-[10px] border border-line bg-surface px-5 py-6 text-center font-mono text-xs text-muted">
        more templates coming soon
      </div>
    </>
  );
}
