import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewFloatingBar } from "@/components/site/preview-floating-bar";
import { items } from "@/lib/registry";

export const dynamicParams = false;
export const generateStaticParams = () => items.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = items.find((i) => i.slug === slug);
  return {
    title: item ? `${item.title} Preview` : "Preview",
    robots: { index: false, follow: false },
  };
}

export default async function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = items.find((i) => i.slug === slug);
  if (!item) notFound();

  return (
    <>
      {item.fullPreview ?? (
        <div className="grid min-h-dvh place-items-center bg-bg p-6 text-fg">{item.preview}</div>
      )}
      <PreviewFloatingBar docsHref={`/docs/${slug}`} title={item.title} />
    </>
  );
}
