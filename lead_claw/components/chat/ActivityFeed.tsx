"use client";

import { Message } from "@/components/ui/Message";

type ActivityFeedProps = {
  messages: string[];
};

export function ActivityFeed({ messages }: ActivityFeedProps) {
  return (
    <>
      {messages.map((text, index) => (
        <Message key={`${index}-${text.slice(0, 12)}`} role="agent">
          <span className="whitespace-pre-wrap">{text}</span>
        </Message>
      ))}
    </>
  );
}
