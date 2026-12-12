import { items } from "@/lib/registry";
import { ItemPage, itemMetadata } from "@/components/docs/item-page";

export const dynamicParams = false;
export const generateStaticParams = () => items.filter((i) => i.kind === "component").map((i) => ({ slug: i.name }));
export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => itemMetadata((await params).slug);

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ItemPage slug={(await params).slug} />;
}
