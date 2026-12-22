"use client";

import { Bubble } from "@/registry/odiaui/components/bubble";
import {
  ChatMessage,
  ChatMessageAction,
  ChatMessageActions,
  ChatMessageAvatar,
  ChatMessageContent,
  ChatMessageHeader,
} from "@/registry/odiaui/components/chat-message";

export function ChatMessageDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <ChatMessage side="end">
        <ChatMessageAvatar name="Rudra Boitei" />
        <ChatMessageContent>
          <ChatMessageHeader time="10:02" />
          <Bubble>Summarise this file for me.</Bubble>
        </ChatMessageContent>
      </ChatMessage>
      <ChatMessage>
        <ChatMessageAvatar name="Assistant" />
        <ChatMessageContent>
          <ChatMessageHeader name="Assistant" time="10:02" />
          <Bubble variant="ghost">It sets up routing and loads the theme.</Bubble>
          <ChatMessageActions>
            <ChatMessageAction label="Copy reply" onClick={() => navigator.clipboard?.writeText("It sets up routing and loads the theme.")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
                <rect x="9" y="9" width="11" height="11" rx="2" />
                <path d="M5 15V6a2 2 0 0 1 2-2h9" />
              </svg>
            </ChatMessageAction>
          </ChatMessageActions>
        </ChatMessageContent>
      </ChatMessage>
    </div>
  );
}
