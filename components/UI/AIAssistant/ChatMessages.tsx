"use client";

import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";
import { ChatMessage as ChatMessageType } from "./types";

interface Props {
  messages: ChatMessageType[];
  onSuggestionClick?: (text: string) => void;
}

export default function ChatMessages({
  messages,
  onSuggestionClick,
}: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="space-y-4">
      {messages.map((message, i) => {
        const isLastAssistantMessage =
          i === messages.length - 1 && message.sender === "assistant";

        return (
          <div key={message.id}>
            <ChatMessage sender={message.sender} text={message.text} />

            {isLastAssistantMessage && !!message.suggestions?.length && (
              <div className="mt-3 flex flex-wrap gap-2 pl-11">
                {message.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => onSuggestionClick?.(suggestion)}
                    data-cursor="Ask"
                    className="rounded-full border border-orange-500/25 bg-zinc-900/60 px-3 py-1.5 text-xs text-zinc-300 transition hover:border-orange-400/50 hover:text-white"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}

      <div ref={bottomRef} />
    </div>
  );
}
