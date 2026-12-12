"use client";
import * as React from "react";
import { ChevronDown, Folder, MoreHorizontal, PanelLeft, Pencil, Pin, PinOff, Plus, Search, Trash2, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChatMenuItem, ChatPopover, chatScrollbar } from "@/components/ui/chat-popover";

type ChatSidebarChat = {
  id: string;
  title: string;
  /** Section label such as "Today". Chats with the same group sit together. */
  group?: string;
  pinned?: boolean;
};
type ChatSidebarProject = { id: string; name: string; count?: number };
type ChatSidebarNavItem = { id: string; label: string; icon: LucideIcon; active?: boolean; onSelect: () => void };

type ChatSidebarProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  chats: ChatSidebarChat[];
  activeChatId?: string | null;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  /** Row actions appear only for the handlers you pass. */
  onRenameChat?: (id: string, title: string) => void;
  onDeleteChat?: (id: string) => void;
  onPinChat?: (id: string, pinned: boolean) => void;
  /** Highlights the New chat row. */
  newChatActive?: boolean;
  /** Keyboard hint shown on New chat. Wire the shortcut yourself. */
  newChatShortcut?: string;

  projects?: ChatSidebarProject[];
  activeProjectId?: string | null;
  onSelectProject?: (id: string) => void;

  /** Extra links under Search, like Artifacts. */
  nav?: ChatSidebarNavItem[];

  /** Logo and name at the top. */
  brand?: { logo?: React.ReactNode; name: string; tagline?: string };
  user?: { name: string; plan?: string; initials?: string };
  /** Content of the account menu. Receives `close`. Leave out for a plain footer. */
  userMenu?: (close: () => void) => React.ReactNode;

  /**
   * `true` (default): a slide-over drawer on phones and a docked column from `md` up.
   * `false`: always a docked column, which is what you want inside your own layout.
   */
  responsive?: boolean;
  className?: string;
};

const rowBase = "flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring";

/** A complete chat sidebar: brand, new chat, search, nav, projects, grouped history with row actions, and an account footer. */
function ChatSidebar({
  open, onOpenChange, chats, activeChatId, onSelectChat, onNewChat, onRenameChat, onDeleteChat, onPinChat,
  newChatActive, newChatShortcut, projects, activeProjectId, onSelectProject, nav, brand, user, userMenu,
  responsive = true, className,
}: ChatSidebarProps) {
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [projectsOpen, setProjectsOpen] = React.useState(true);
  const [renaming, setRenaming] = React.useState<string | null>(null);
  const searchRef = React.useRef<HTMLInputElement>(null);
  const skipCommit = React.useRef(false);

  const q = query.trim().toLowerCase();
  const shown = chats.filter((c) => !q || c.title.toLowerCase().includes(q));
  const groups: [string, ChatSidebarChat[]][] = [];
  const pinned = shown.filter((c) => c.pinned);
  if (pinned.length) groups.push(["Pinned", pinned]);
  for (const c of shown.filter((c) => !c.pinned)) {
    const label = c.group ?? "Chats";
    const hit = groups.find(([g]) => g === label);
    if (hit) hit[1].push(c); else groups.push([label, [c]]);
  }

  const dismissOnMobile = () => { if (responsive && typeof window !== "undefined" && !window.matchMedia("(min-width: 768px)").matches) onOpenChange(false); };
  const hasRowMenu = !!(onPinChat || onRenameChat || onDeleteChat);

  const aside = (
    <aside
      aria-label="Sidebar"
      inert={!open || undefined}
      className={cn(
        "flex flex-col rounded-2xl border bg-card",
        responsive
          ? cn("fixed inset-y-2 left-2 z-40 w-72 shadow-xl transition-transform duration-200 md:static md:z-auto md:h-full md:w-64 md:shrink-0 md:shadow-none", open ? "translate-x-0" : "-translate-x-[110%] md:hidden")
          : cn("relative h-full w-64 shrink-0", !open && "hidden"),
        className,
      )}
    >
      <div className="flex items-center justify-between px-4 pb-1 pt-4">
        <div className="flex min-w-0 items-center gap-2.5">
          {brand?.logo}
          {brand && (
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-semibold leading-none tracking-[-0.02em]">{brand.name}</span>
              {brand.tagline && <span className="mt-[3px] block truncate text-[9px] font-medium uppercase leading-none tracking-[0.16em] text-muted-foreground">{brand.tagline}</span>}
            </span>
          )}
        </div>
        <Button variant="ghost" size="icon-sm" className="text-muted-foreground" aria-label="Close sidebar" onClick={() => onOpenChange(false)}><PanelLeft /></Button>
      </div>

      <nav className="space-y-0.5 px-2 pt-2 text-sm">
        <button onClick={() => { onNewChat(); dismissOnMobile(); }} className={cn(rowBase, newChatActive && "bg-accent")}>
          <Plus className="size-4 text-muted-foreground" />
          <span className="flex-1">New chat</span>
          {newChatShortcut && <kbd className="hidden font-sans text-xs text-muted-foreground md:block">{newChatShortcut}</kbd>}
        </button>
        <button
          onClick={() => { setSearchOpen((o) => !o); setQuery(""); window.setTimeout(() => searchRef.current?.focus(), 0); }}
          aria-expanded={searchOpen}
          className={rowBase}
        >
          <Search className="size-4 text-muted-foreground" />Search chats
        </button>
        {searchOpen && (
          <div className="px-1 pb-1">
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Escape") { setSearchOpen(false); setQuery(""); } }}
              placeholder="Search by title"
              aria-label="Search chats"
              className="h-8 w-full rounded-lg border bg-background px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        )}
        {nav?.map((n) => (
          <button key={n.id} onClick={() => { n.onSelect(); dismissOnMobile(); }} className={cn(rowBase, n.active && "bg-accent")}>
            <n.icon className="size-4 text-muted-foreground" />{n.label}
          </button>
        ))}
      </nav>

      <div className={cn("min-h-0 flex-1 overflow-y-auto px-2 pb-2 pt-3 text-sm", chatScrollbar)}>
        {projects && projects.length > 0 && (
          <>
            <button onClick={() => setProjectsOpen((o) => !o)} aria-expanded={projectsOpen} className="flex w-full items-center gap-1 px-2.5 pb-1 text-xs text-muted-foreground hover:text-foreground">
              Projects<ChevronDown className={cn("size-3 transition-transform", !projectsOpen && "-rotate-90")} />
            </button>
            {projectsOpen && projects.map((p) => (
              <button key={p.id} onClick={() => { onSelectProject?.(p.id); dismissOnMobile(); }} className={cn(rowBase, activeProjectId === p.id && !activeChatId && "bg-accent")}>
                <Folder className="size-4 text-muted-foreground" /><span className="flex-1 truncate">{p.name}</span>
                <span className="text-xs text-muted-foreground">{p.count || ""}</span>
              </button>
            ))}
          </>
        )}

        {groups.map(([label, list]) => (
          <div key={label} className="pt-4 first:pt-0">
            <p className="px-2.5 pb-1 text-xs text-muted-foreground">{label}</p>
            {list.map((c) => (
              <div key={c.id} className={cn("group/row relative flex items-center rounded-xl transition-colors hover:bg-accent", c.id === activeChatId && "bg-accent")}>
                {renaming === c.id ? (
                  <input
                    autoFocus
                    defaultValue={c.title}
                    aria-label="Rename chat"
                    onBlur={(e) => {
                      if (!skipCommit.current) { const t = e.target.value.trim(); if (t && t !== c.title) onRenameChat?.(c.id, t); }
                      skipCommit.current = false;
                      setRenaming(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") e.currentTarget.blur();
                      if (e.key === "Escape") { skipCommit.current = true; e.currentTarget.blur(); }
                    }}
                    className="mx-1 my-0.5 h-8 w-full rounded-lg border bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                ) : (
                  <>
                    <button onClick={() => { onSelectChat(c.id); dismissOnMobile(); }} aria-current={c.id === activeChatId ? "page" : undefined} className="flex min-w-0 flex-1 items-center gap-2 rounded-xl px-2.5 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring">
                      {c.pinned && <Pin className="size-3 shrink-0 text-muted-foreground" />}
                      <span className="truncate">{c.title}</span>
                    </button>
                    {hasRowMenu && (
                      <div className="pr-1 opacity-0 transition-opacity focus-within:opacity-100 group-hover/row:opacity-100 max-md:opacity-100">
                        <ChatPopover align="right" className="w-44" trigger={({ toggle }) => (
                          <Button variant="ghost" size="icon-sm" className="size-7 rounded-lg text-muted-foreground" aria-label="Chat options" onClick={toggle}><MoreHorizontal /></Button>
                        )}>
                          {(close) => (
                            <>
                              {onPinChat && <ChatMenuItem icon={c.pinned ? PinOff : Pin} onClick={() => { onPinChat(c.id, !c.pinned); close(); }}>{c.pinned ? "Unpin" : "Pin"}</ChatMenuItem>}
                              {onRenameChat && <ChatMenuItem icon={Pencil} onClick={() => { setRenaming(c.id); close(); }}>Rename</ChatMenuItem>}
                              {onDeleteChat && <ChatMenuItem icon={Trash2} danger onClick={() => { onDeleteChat(c.id); close(); }}>Delete</ChatMenuItem>}
                            </>
                          )}
                        </ChatPopover>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        ))}
        {q && shown.length === 0 && <p className="px-2.5 pt-4 text-sm text-muted-foreground">No chats match “{query}”.</p>}
        {!q && chats.length === 0 && <p className="px-2.5 pt-4 text-sm text-muted-foreground">Your chats will show up here.</p>}
      </div>

      {user && (
        <div className="border-t p-2">
          {(() => {
            const inner = (toggle?: () => void) => (
              <button onClick={toggle} disabled={!toggle} className="flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:hover:bg-transparent">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                  {user.initials ?? user.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase()}
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-sm font-medium">{user.name}</span>
                  {user.plan && <span className="block text-xs text-muted-foreground">{user.plan}</span>}
                </span>
                {toggle && <ChevronDown className="size-4 text-muted-foreground" />}
              </button>
            );
            return userMenu ? (
              <ChatPopover side="top" className="w-60" trigger={({ toggle }) => inner(toggle)}>{userMenu}</ChatPopover>
            ) : inner();
          })()}
        </div>
      )}
    </aside>
  );

  return (
    <>
      {responsive && open && <div className="fixed inset-0 z-30 bg-black/30 md:hidden" onClick={() => onOpenChange(false)} aria-hidden />}
      {aside}
    </>
  );
}

export { ChatSidebar };
export type { ChatSidebarProps, ChatSidebarChat, ChatSidebarProject, ChatSidebarNavItem };
