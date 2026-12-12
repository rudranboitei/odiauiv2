import { ArrowUpRight, Wand2 } from "lucide-react";
import { site } from "@/lib/config";
import { items } from "@/registry/items";
import { hrefOf } from "@/lib/registry";
import { Logo } from "./logo";
import { Search } from "./search";
import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";
import { AnnouncementBar } from "./announcement-bar";

export function SiteHeader() {
  const entries = items.map((i) => ({ name: i.name, title: i.title, description: i.description, category: i.category, href: hrefOf(i) }));
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-[1104px] items-center justify-between px-6">
          <div className="flex items-center gap-8">
            <a href="/" aria-label="odiaui home"><Logo className="h-[22px]" /></a>
            <nav aria-label="Main" className="hidden items-center gap-5 text-sm text-muted-foreground lg:flex">
              {site.nav.map((n) => <a key={n.href} href={n.href} {...(n.external ? { target: "_blank", rel: "noopener" } : {})} className="inline-flex items-center gap-1 transition-colors hover:text-foreground">{n.label}{n.external && <ArrowUpRight className="size-3 opacity-60" />}</a>)}
            </nav>
          </div>
          <div className="flex items-center gap-1">
            <Search entries={entries} />
            <a href="/mcp" aria-label="AI tools" className="rounded-full p-2 text-muted-foreground hover:text-foreground"><Wand2 className="size-[18px]" /></a>
            <ThemeToggle />
            <MobileNav links={site.nav} />
            <a href="/signin" className="ml-2 inline-flex h-8 items-center rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground">Sign in</a>
          </div>
        </div>
      </header>
    </>
  );
}
