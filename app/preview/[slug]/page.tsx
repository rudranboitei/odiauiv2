import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewFloatingBar } from "@/components/preview-floating-bar";
import { items } from "@/lib/registry";
import { Hero } from "@/registry/odiaui/hero-fintech/hero";
import { LogoSlider } from "@/registry/odiaui/hero-fintech/logo-slider";
import { SiteHeader } from "@/registry/odiaui/hero-fintech/site-header";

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

const FULL_PREVIEWS: Record<string, () => React.ReactNode> = {
  "hero-fintech": () => (
    <div className="min-h-dvh bg-white text-neutral-950">
      <SiteHeader />
      <Hero />
      <LogoSlider />
    </div>
  ),
};

export default async function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = items.find((i) => i.slug === slug);
  if (!item) notFound();

  const renderFull = FULL_PREVIEWS[slug];

  return (
    <>
      {renderFull ? (
        renderFull()
      ) : (
        <div className="grid min-h-dvh place-items-center bg-bg p-6 text-fg">{item.preview}</div>
      )}
      <PreviewFloatingBar docsHref={`/docs/${slug}`} title={item.title} />
    </>
  );
}
