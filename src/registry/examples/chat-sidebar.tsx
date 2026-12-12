"use client";
import * as React from "react";
import { LayoutGrid, LogOut, Settings } from "lucide-react";
import { ChatSidebar, type ChatSidebarChat } from "@/components/ui/chat-sidebar";
import { ChatMenuItem } from "@/components/ui/chat-popover";

const START: ChatSidebarChat[] = [
  { id: "1", title: "Fix spacing on cards", group: "Today" },
  { id: "2", title: "Need better empty state", group: "Today" },
  { id: "3", title: "Update sidebar structure", group: "Yesterday", pinned: true },
  { id: "4", title: "Debounced search hook", group: "Previous 7 days" },
];

export default function ChatSidebarDemo() {
  const [chats, setChats] = React.useState(START);
  const [active, setActive] = React.useState<string | null>("1");
  return (
    <div className="flex h-[560px]">
      <ChatSidebar
        responsive={false} open onOpenChange={() => {}}
        brand={{ name: "Odia", tagline: "Culture & Heritage" }}
        chats={chats} activeChatId={active} onSelectChat={setActive} onNewChat={() => setActive(null)} newChatActive={!active} newChatShortcut="⌘K"
        onRenameChat={(id, title) => setChats((c) => c.map((x) => (x.id === id ? { ...x, title } : x)))}
        onPinChat={(id, pinned) => setChats((c) => c.map((x) => (x.id === id ? { ...x, pinned } : x)))}
        onDeleteChat={(id) => setChats((c) => c.filter((x) => x.id !== id))}
        projects={[{ id: "g", name: "Growth Campaign", count: 2 }, { id: "r", name: "User Research" }]}
        nav={[{ id: "a", label: "Artifacts", icon: LayoutGrid, onSelect: () => {} }]}
        user={{ name: "Ananya Das", plan: "Pro plan" }}
        userMenu={(close) => (<><ChatMenuItem icon={Settings} onClick={close}>Settings</ChatMenuItem><ChatMenuItem icon={LogOut} onClick={close}>Sign out</ChatMenuItem></>)}
      />
    </div>
  );
}
