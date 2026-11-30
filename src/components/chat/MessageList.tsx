
"use client";

import { useEffect, useRef } from "react";
import type { ChatMessage } from "../../types/chat";
import MessageBubble from "./MessageBubble";

interface Source {
  document_name: string;
  page_number: number;
  excerpt: string;
}

interface MessageListProps {
  messages: ChatMessage[];
  onSourceClick: (source: Source) => void;
}

export default function MessageList({
  messages,
  onSourceClick,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto px-5 py-8 sm:px-8">
      <div className="mx-auto flex w-full max-w-[850px] flex-col gap-7">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            onSourceClick={onSourceClick}
          />
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
