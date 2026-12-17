import Link from "next/link";
import { items } from "@/lib/registry";
import { Preview } from "@/components/preview";
import { Tabs } from "@/components/tabs";

export default function Home() {
  const feed = (
    <>
      {items.map((i) => <Preview key={i.slug} item={i} />)}
      <Link href="/templates" className="grid grid-cols-2 gap-1 px-5 py-9 sm:px-9">
        {["Templates", "Coming soon"].map((t) => <span key={t} className="grid aspect-[4/3] place-items-center bg-panel text-muted">{t}</span>)}
      </Link>
    </>
  );
  const info = (
    <div className="space-y-3 px-5 py-9 sm:px-9">
      <p>odiaui is a copy-paste React component library built on the shadcn registry.</p>
      <p className="text-muted">Install with one command or copy the source. The code lives in your project, so you can change anything.</p>
      <Link href="/docs/installation" className="underline">Get started</Link>
    </div>
  );
  return (
    <>
      <header className="px-5 pt-[76px] sm:px-9">
        <img src="/profile.jpg" alt="@rudranboitei" className="size-[46px] rounded-full object-cover" />
        <div className="mt-5">
          <h1>odiaui</h1>
          <p>React components by @rudranboitei</p>
          <a href="https://odiaui.xyz" className="underline">odiaui.xyz</a>
        </div>
        <p className="mt-4 text-xs text-muted">Free to copy<br />Built on the shadcn registry</p>
      </header>
      <Tabs className="mt-8 border-b border-line px-5 pb-4 sm:px-9"
        right={<a href="https://github.com/rudranboitei" className="text-muted hover:text-fg">GitHub</a>}
        tabs={[{ label: "Components", node: feed }, { label: "Information", node: info }]} />
    </>
  );
}
