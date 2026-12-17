import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Templates",
  description: "Full Next.js and React templates from odiaui — coming soon.",
  path: "/templates",
});

export default function Templates() {
  return (
    <div className="p-6 py-20 text-center">
      <h1 className="text-lg font-medium">Templates are coming soon</h1>
      <p className="mt-2 text-muted">For now, try the Signature block or the Button component.</p>
    </div>
  );
}
