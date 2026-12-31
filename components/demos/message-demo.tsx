"use client";

import {
  ChatThread,
  MessageGroup,
  Message,
  MessageAvatar,
  MessageImage,
  MessageFile,
  TypingBubble,
  TypingIndicator,
  MessageDivider,
} from "@/registry/odiaui/components/message";

const oliver = <MessageAvatar name="Oliver Reed" src="https://api.dicebear.com/9.x/glass/svg?seed=Oliver" />;
const me = <MessageAvatar name="Rudra" src="https://api.dicebear.com/9.x/adventurer/svg?seed=Rudra" />;

const deployGraph =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320">
      <rect width="480" height="320" fill="#18181b"/>
      <g stroke="#ffffff" stroke-opacity=".08">
        <path d="M0 80h480M0 160h480M0 240h480M120 0v320M240 0v320M360 0v320"/>
      </g>
      <path d="M36 254c56-8 76-72 132-62s76-58 132-68 82-38 144-58" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
      <path d="M36 254c56-8 76-72 132-62s76-58 132-68 82-38 144-58v220H36Z" fill="#38bdf8" fill-opacity=".14"/>
      <circle cx="300" cy="124" r="7" fill="#fff"/>
      <text x="32" y="42" fill="#ffffff" fill-opacity=".7" font-family="monospace" font-size="15">Deploy graph</text>
    </svg>`,
  );

export function MessageDemo() {
  return (
    <div className="max-h-[560px] w-full max-w-xl overflow-y-auto rounded-2xl border border-line bg-surface p-5 [[data-catalog-card]_&]:h-full [[data-catalog-card]_&]:max-h-none [[data-catalog-card]_&]:p-3">
      <ChatThread>
        <MessageDivider>Today</MessageDivider>

        <MessageGroup side="end" avatar={me}>
          <Message>Deploying to prod real quick.</Message>
        </MessageGroup>
        <MessageGroup avatar={oliver}>
          <Message>It's 4:55 PM. On a Friday.</Message>
        </MessageGroup>
        <MessageGroup side="end" avatar={me} status="delivered">
          <Message>It's a one-line change.</Message>
        </MessageGroup>

        {/* Grouped bubbles, avatarAt="first", hover time and reactions */}
        <MessageGroup avatar={oliver} avatarAt="first" name="Oliver Reed" time="4:56 PM">
          <Message>It's always a one-line change 😭.</Message>
          <Message reactions={[{ emoji: "👍", count: 1, active: true }]}>
            Alright, let me take a look.
          </Message>
        </MessageGroup>
        <TypingIndicator name="Oliver" />

        <MessageDivider>Variants</MessageDivider>

        <MessageGroup name="Oliver Reed" time="4:58 PM" avatar={oliver}>
          <Message
            reactions={[{ emoji: "🔥", count: 3 }, { emoji: "👀", count: 1, active: true }]}
            time="4:58 PM"
          >
            Staging looks clean.
          </Message>
        </MessageGroup>
        <MessageGroup side="end" avatar={me}>
          <Message reply={{ name: "Oliver Reed", text: "Staging looks clean." }}>Ship it then.</Message>
        </MessageGroup>
        <MessageGroup avatar={oliver}>
          <Message variant="media">
            <MessageImage src={deployGraph} alt="Deploy graph" />
          </Message>
          <Message variant="media">
            <MessageFile name="release-notes.pdf" size="248 KB" />
          </Message>
        </MessageGroup>
        <MessageGroup side="end" avatar={me} status="read">
          <Message edited>Merged. Rolling out.</Message>
        </MessageGroup>
        <MessageGroup side="end">
          <Message variant="deleted" />
        </MessageGroup>
        <MessageGroup side="end" avatar={me}>
          <Message variant="emoji">🚀</Message>
        </MessageGroup>

        <MessageDivider>Statuses &amp; typing</MessageDivider>

        <MessageGroup side="end" avatar={me} status="sending">
          <Message>Sending state</Message>
        </MessageGroup>
        <MessageGroup side="end" avatar={me} status="sent">
          <Message>Sent state</Message>
        </MessageGroup>
        <MessageGroup side="end" avatar={me} status="delivered">
          <Message>Delivered state</Message>
        </MessageGroup>
        <MessageGroup side="end" avatar={me} status="read">
          <Message>Read state</Message>
        </MessageGroup>
        <MessageGroup side="end" avatar={me} status="failed" onRetry={() => {}}>
          <Message>Network dropped</Message>
        </MessageGroup>
        <MessageGroup avatar={oliver}>
          <TypingBubble />
        </MessageGroup>
      </ChatThread>
    </div>
  );
}
