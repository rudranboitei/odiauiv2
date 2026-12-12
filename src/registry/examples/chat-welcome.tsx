"use client";
import * as React from "react";
import { FileText, Sparkles } from "lucide-react";
import { ChatWelcome } from "@/components/ui/chat-welcome";
import { ChatInput } from "@/components/ui/chat-input";

export default function ChatWelcomeDemo() {
  const [value, setValue] = React.useState("");
  return (
    <ChatWelcome
      heading="Where should we start?"
      logo={<Sparkles className="size-5" />}
      suggestions={[
        { icon: Sparkles, label: "Write a launch note", prompt: "Write a short launch announcement" },
        { icon: FileText, label: "Summarize a document", prompt: "Summarize the key decisions from our last doc" },
      ]}
      onSuggestion={(s) => setValue(s.prompt)}
    >
      <ChatInput value={value} onValueChange={setValue} onSend={() => setValue("")} menuSide="bottom" />
    </ChatWelcome>
  );
}
