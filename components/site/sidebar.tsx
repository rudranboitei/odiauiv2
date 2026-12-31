"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { nav, type NavGroup } from "@/lib/nav";
import {
  BlocksIcon,
  BookIcon,
  ChatBubbleIcon,
  ComponentIcon,
  HomeIcon,
  ScaleIcon,
  SearchIcon,
  TemplatesIcon,
  TypeMotionIcon,
} from "./icons";

function GroupIcon({ iconKey, active }: { iconKey: NavGroup["iconKey"]; active: boolean }) {
  const cls = `size-3.5 shrink-0 ${active ? "text-fg" : "text-muted-foreground/80"}`;
  switch (iconKey) {
    case "ai":
      return <ChatBubbleIcon className={cls} />;
    case "text":
      return <TypeMotionIcon className={cls} />;
    case "blocks":
      return <BlocksIcon className={cls} />;
    case "templates":
      return <TemplatesIcon className={cls} />;
    default:
      return <ComponentIcon className={cls} />;
  }
}

export function SidebarNav({
  onOpenSearch,
  onNavigate,
}: {
  onOpenSearch?: () => void;
  onNavigate?: () => void;
}) {
  const path = usePathname();
  const navRef = useRef<HTMLElement>(null);

  const activeGroupTitle = useMemo(() => {
    const matched = nav.find(
      (g) => path === g.href.split("?")[0] || g.links.some((l) => l.href === path),
    );
    return matched?.title ?? "Components";
  }, [path]);

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => ({
    [activeGroupTitle]: true,
  }));

  useEffect(() => {
    setOpenGroups((prev) => ({ ...prev, [activeGroupTitle]: true }));
  }, [activeGroupTitle]);

  useEffect(() => {
    const activeEl = navRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [path]);

  const TopLink = ({
    href,
    label,
    icon,
  }: {
    href: string;
    label: string;
    icon: React.ReactNode;
  }) => {
    const active = path === href;
    return (
      <Link
        href={href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={`flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 text-[13px] transition-colors ${
          active
            ? "bg-surface font-medium text-fg shadow-xs"
            : "text-muted-foreground hover:bg-surface/60 hover:text-fg"
        }`}
      >
        <span className={active ? "text-accent" : "text-muted-foreground/80"}>{icon}</span>
        <span className="truncate">{label}</span>
      </Link>
    );
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      {onOpenSearch && (
        <div className="pb-4 lg:hidden">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search docs"
            className="flex h-10 w-full items-center justify-between gap-2 rounded-full border border-line bg-surface px-3.5 text-[13px] text-muted-foreground transition-colors hover:border-line-strong hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          >
            <span className="inline-flex items-center gap-2 truncate">
              <SearchIcon className="size-3.5 shrink-0 text-muted-foreground" />
              <span>Search...</span>
            </span>
            <kbd className="rounded-md bg-panel px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              ⌘K
            </kbd>
          </button>
        </div>
      )}

      {/* Quiet navigation */}
      <nav ref={navRef} aria-label="Sidebar navigation" className="no-scrollbar flex-1 space-y-5 overflow-y-auto pb-8 pr-1">
        <div className="space-y-0.5">
          <div className="px-2.5 pb-1 text-[11px] font-medium text-muted-foreground/75">
            Getting started
          </div>
          <TopLink href="/" label="Overview" icon={<HomeIcon className="size-3.5 shrink-0" />} />
          <TopLink href="/docs/installation" label="Installation" icon={<BookIcon className="size-3.5 shrink-0" />} />
          <TopLink href="/legal" label="Legal & License" icon={<ScaleIcon className="size-3.5 shrink-0" />} />
        </div>

        <div className="space-y-2 border-t border-line pt-4">
          {nav.map((group) => {
            const isOpen = Boolean(openGroups[group.title]);
            const groupActive = path === group.href.split("?")[0];
            return (
              <div key={group.title} className="space-y-1">
                <div className="flex items-center justify-between rounded-lg px-2.5 py-1 transition-colors hover:bg-surface/60">
                  <Link
                    href={group.href}
                    onClick={onNavigate}
                    className={`flex flex-1 items-center gap-2 truncate text-[12.5px] font-medium transition-colors ${
                      groupActive || isOpen ? "text-fg" : "text-muted-foreground hover:text-fg"
                    }`}
                  >
                    <GroupIcon iconKey={group.iconKey} active={groupActive || isOpen} />
                    <span className="truncate">{group.title}</span>
                  </Link>
                  <button
                    type="button"
                    aria-label={`Toggle ${group.title}`}
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenGroups((prev) => ({ ...prev, [group.title]: !isOpen }))
                    }
                    className="grid size-5 place-items-center rounded text-muted-foreground transition-colors hover:text-fg"
                  >
                    <ChevronRight
                      className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-90" : "rotate-0"}`}
                    />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.16, ease: [0.2, 0.8, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="ml-2.5 space-y-0.5 border-l border-line pl-2.5 py-0.5">
                        {group.links.map((item) => {
                          const active = path === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={onNavigate}
                              aria-current={active ? "page" : undefined}
                              className={`block truncate rounded-lg px-2.5 py-1.5 text-[13px] transition-colors ${
                                active
                                  ? "bg-surface font-medium text-fg"
                                  : "text-muted-foreground hover:bg-surface/60 hover:text-fg"
                              }`}
                            >
                              {item.title}
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
