"use client";

import * as React from "react";
import { Chat, type ChatTurn } from "@/registry/odiaui/components/chat";

const reply = "I checked the project. The build stops while **fetching a font**, so your code is fine.\n\n1. Check your network\n2. Run it again\n\n```bash\nbun run build\n```";

export function ChatDemo() {
  const [messages, setMessages] = React.useState<ChatTurn[]>([]);
  const [streaming, setStreaming] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);

  React.useEffect(() => () => window.clearInterval(timer.current), []);

  const stop = () => {
    window.clearInterval(timer.current);
    setStreaming(false);
  };

  const send = (text: string) => {
    const id = crypto.randomUUID();
    const words = reply.split(/(?<= )/);
    let step = 0;
    setMessages((list) => [
      ...list,
      { id: `${id}-q`, role: "user", content: text },
      { id, role: "assistant", content: "", reasoning: "Look at the build log first.", thinkingSeconds: 1 },
    ]);
    setStreaming(true);
    timer.current = window.setInterval(() => {
      step += 1;
      const content = words.slice(0, Math.max(0, step - 8)).join("");
      setMessages((list) => list.map((m) => (m.id === id ? { ...m, content } : m)));
      if (step - 8 >= words.length) stop();
    }, 120);
  };

  return (
    <Chat
      className="max-w-xl"
      messages={messages}
      streaming={streaming}
      onSend={send}
      onStop={stop}
      suggestions={["Why did my build fail?", "Write a test"]}
    />
  );
}
