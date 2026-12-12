"use client";
import * as React from "react";
import { ChevronDown } from "lucide-react";
import { ScrollArea } from "@/components/site-ui/scroll-area";
import Link from "next/link";
type Group = { title: string; links: { name: string; title: string; href: string }[] };

const useIsoLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

export function SidebarView({ groups, current }: { groups: Group[]; current?: string }) {
  const viewport = React.useRef<HTMLDivElement>(null);
  const [closed, setClosed] = React.useState<Record<string, boolean>>({});

  // Keep the active page visible when the sidebar mounts, before paint to avoid a scroll jump.
  useIsoLayoutEffect(() => {
    const el = viewport.current?.querySelector<HTMLElement>('[aria-current="page"]');
    const box = viewport.current;
    if (!el || !box) return;
    const boxRect = box.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const inView = elRect.top >= boxRect.top && elRect.bottom <= boxRect.bottom;
    if (inView) return;
    const delta = elRect.top - boxRect.top - box.clientHeight / 2 + el.clientHeight / 2;
    box.scrollTo({ top: Math.max(0, box.scrollTop + delta), behavior: "instant" });
  }, [current]);

  return (
    <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] border-r lg:block">
      <ScrollArea ref={viewport} viewportClassName="py-6 pr-3 pl-0">
        <nav aria-label="Components" className="relative grid gap-5 text-sm">
          {groups.map((g) => {
            const isClosed = closed[g.title] && !g.links.some((l) => l.name === current);
            return (
              <div key={g.title}>
                <button
                  type="button"
                  aria-expanded={!isClosed}
                  onClick={() => setClosed((c) => ({ ...c, [g.title]: !c[g.title] }))}
                  className="mb-1.5 flex w-full items-center justify-between rounded-md px-3 py-1 text-left outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring/60"
                >
                  <span className="font-medium">{g.title}</span>
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <span className="font-mono text-xs">{g.links.length}</span>
                    <ChevronDown className={`size-3.5 transition-transform ${isClosed ? "-rotate-90" : ""}`} />
                  </span>
                </button>
                {!isClosed && (
                  <ul className="ml-3 border-l">
                    {g.links.map((l) => (
                      <li key={l.name}>
                        <Link
                          href={l.href}
                          aria-current={l.name === current ? "page" : undefined}
                          className={`-ml-px block border-l-2 px-3 py-1.5 transition-colors ${l.name === current ? "border-foreground bg-muted font-medium" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                        >
                          {l.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </ScrollArea>
    </aside>
  );
}
