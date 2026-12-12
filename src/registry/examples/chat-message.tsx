"use client";
import * as React from "react";
import { ChatAssistantMessage, ChatUserMessage, type ChatMessageData } from "@/components/ui/chat-message";

const user: ChatMessageData = { id: "u", role: "user", content: "Explain how design tokens work, simply.", attachments: [{ id: "a", kind: "file", name: "tokens.json", sub: "4 KB" }] };

export default function ChatMessageDemo() {
  const [feedback, setFeedback] = React.useState<"up" | "down" | null>(null);
  const bot: ChatMessageData = {
    id: "b", role: "assistant", status: "done", feedback, think: "Keep it to one idea and one example.", thinkSecs: 2,
    content: "Design tokens are **named values** for things like colour and spacing.\n\n- Name the value once.\n- Use the name everywhere.\n- Change it in one place and the whole product follows.",
  };
  return (
    <div className="w-full max-w-xl space-y-8">
      <ChatUserMessage message={user} />
      <ChatAssistantMessage message={bot} isLast onRegenerate={() => {}} onFeedback={(f) => setFeedback((c) => (c === f ? null : f))} />
      <ChatAssistantMessage message={{ id: "t", role: "assistant", content: "", status: "thinking" }} />
    </div>
  );
}
