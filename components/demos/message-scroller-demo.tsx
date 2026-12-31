"use client";

import * as React from "react";
import { MessageScroller, MessageScrollerItem } from "@/registry/odiaui/components/message-scroller";
import { Bubble, BubbleGroup } from "@/registry/odiaui/components/bubble";

export function MessageScrollerDemo() {
  const [turns, setTurns] = React.useState([1, 2, 3]);

  return (
    <div className="flex w-full max-w-md flex-col gap-2 [[data-catalog-card]_&]:h-full">
      <MessageScroller className="h-80 rounded-xl border border-border [[data-catalog-card]_&]:h-[195px]">
        {turns.map((n) => (
          <React.Fragment key={n}>
            <MessageScrollerItem anchor>
              <BubbleGroup side="end">
                <Bubble>Question {n}</Bubble>
              </BubbleGroup>
            </MessageScrollerItem>
            <MessageScrollerItem>
              <Bubble variant="ghost">Reply {n}. Scroll up and use the arrow to return to the latest message.</Bubble>
            </MessageScrollerItem>
          </React.Fragment>
        ))}
      </MessageScroller>
      <button type="button" onClick={() => setTurns((t) => [...t, t[t.length - 1] + 1])} className="text-sm font-medium underline">
        Add a turn
      </button>
    </div>
  );
}
