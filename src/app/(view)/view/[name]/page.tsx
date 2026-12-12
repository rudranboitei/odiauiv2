import { notFound } from "next/navigation";
import { items } from "@/lib/registry";
import { demos } from "@/registry/demos";

export const dynamicParams = false;
export const generateStaticParams = () => items.map((i) => ({ name: i.name }));

export default async function ViewPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const load = demos[name];
  if (!load) notFound();
  const { default: Demo } = await load();
  return <div className="flex min-h-[70dvh] items-center justify-center p-8"><Demo /></div>;
}
