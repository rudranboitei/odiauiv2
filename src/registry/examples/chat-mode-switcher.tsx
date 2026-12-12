"use client";
import * as React from "react";
import { Code, MessageSquare, Palette, Zap } from "lucide-react";
import { ChatModeSwitcher } from "@/components/ui/chat-mode-switcher";

const OPTIONS = [
  { value: "chat", label: "Chat", icon: MessageSquare },
  { value: "agent", label: "Agent", icon: Zap },
  { value: "code", label: "Code", icon: Code },
  { value: "design", label: "Design", icon: Palette },
];

export default function ChatModeSwitcherDemo() {
  const [mode, setMode] = React.useState("chat");
  return <ChatModeSwitcher options={OPTIONS} value={mode} onValueChange={setMode} />;
}
