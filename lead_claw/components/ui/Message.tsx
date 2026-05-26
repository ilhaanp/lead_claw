"use client";

import type { ReactNode } from "react";

type MessageProps = {
  role: "agent" | "user";
  children: ReactNode;
  className?: string;
};

export function Message({ role, children, className = "" }: MessageProps) {
  const isAgent = role === "agent";

  return (
    <div
      className={`flex w-full ${isAgent ? "justify-start" : "justify-end"} animate-message-in`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-[0_0_0_1px_rgba(255,255,255,0.06)] transition-all duration-200 ease-out md:max-w-[75%] ${
          isAgent
            ? "bg-[#111111] text-zinc-100"
            : "bg-[#f97316] text-[#0a0a0a] font-medium"
        } ${className}`}
      >
        {isAgent && (
          <span
            className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#f97316]/15 text-sm"
            aria-hidden
          >
            🦀
          </span>
        )}
        {children}
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex justify-start animate-message-in">
      <div className="flex items-center gap-2 rounded-2xl bg-[#111111] px-4 py-3 shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
        <span
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#f97316]/15 text-sm"
          aria-hidden
        >
          🦀
        </span>
        <span className="flex items-center gap-1" aria-label="Agent thinking">
          <span className="typing-dot" />
          <span className="typing-dot [animation-delay:150ms]" />
          <span className="typing-dot [animation-delay:300ms]" />
        </span>
      </div>
    </div>
  );
}
