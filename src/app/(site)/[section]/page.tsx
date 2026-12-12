import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section, Eyebrow } from "@/components/layout/section";
import { AsciiField } from "@/components/layout/ascii-field";
import { site } from "@/lib/config";

const slugs = ["templates", "mcp"];
export const dynamicParams = false;
export const generateStaticParams = () => [...slugs, "signin", "license", "contact"].map((section) => ({ section }));

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  const name = section.charAt(0).toUpperCase() + section.slice(1);
  return { title: `${name}, coming soon`, robots: { index: false, follow: true }, alternates: { canonical: `/${section}` } };
}

export default async function SoonPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (![...slugs, "signin", "license", "contact"].includes(section)) notFound();
  return (
    <Section joints={false} last className="relative overflow-hidden px-6 py-40 text-center">
      <AsciiField word={section.toUpperCase()} />
      <div className="relative">
        <Eyebrow>{section}</Eyebrow>
        <h1 className="mt-4 text-6xl font-semibold tracking-[-0.04em] capitalize">{section} is coming soon.</h1>
        <a href="/ui" className="mt-8 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground">Browse components</a>
      </div>
    </Section>
  );
}
