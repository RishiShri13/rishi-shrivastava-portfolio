"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Send } from "lucide-react";

import QuickActions from "./QuickActions";
import TypingIndicator from "./TypingIndicator";
import ChatMessages from "./ChatMessages";

import { chatData } from "./chatData";
import { ChatMessage } from "./types";

import { askAssistant } from "@/lib/ai/conversation-engine";
import {
  loadMemory,
  recordMessage,
  recordTopic,
  recordResumeDownload,
} from "@/lib/ai/conversation-memory";
import { QUICK_ACTION_QUERIES, QUICK_ACTION_LABELS } from "@/lib/ai/quick-actions";
import type { ConversationContext } from "@/types/assistant";

interface AssistantPanelProps {
  open: boolean;
  onClose: () => void;
}

const WELCOME_TEXT = `👋 Hi! I'm Rishi's AI Assistant.

Welcome to my interactive portfolio.

I can tell you about:

• AI / ML Projects

• Technical Skills

• Internship Experience

• Hackathons

• Resume

• Contact Information

Ask me anything, or click an option below to explore.`;

export default function AssistantPanel({
  open,
  onClose,
}: AssistantPanelProps) {

  const scrollRef = useRef<HTMLDivElement>(null);

  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: "assistant",
      text: WELCOME_TEXT,
    },
  ]);

  // Structured conversation memory (localStorage-backed). Lazily loaded once
  // per mount so it survives a page refresh but doesn't fight React's render.
  const memoryRef = useRef<ConversationContext | null>(null);
  if (memoryRef.current === null) {
    memoryRef.current = loadMemory();
  }

  // Lock portfolio scrolling
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Auto scroll chat
  useEffect(() => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollTop =
      scrollRef.current.scrollHeight;

  }, [messages, typing]);

  const ask = async (query: string, displayText?: string) => {
    const trimmed = query.trim();
    if (!trimmed || !memoryRef.current) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "user",
        text: displayText ?? trimmed,
      },
    ]);
    memoryRef.current = recordMessage(memoryRef.current, "user", trimmed);

    setInput("");
    setTyping(true);

    const response = await askAssistant(trimmed, memoryRef.current);

    // The local engine resolves instantly — a short delay keeps the
    // typing indicator feeling like a real reply instead of a flash.
    await new Promise((resolve) => setTimeout(resolve, 550));

    setTyping(false);

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + 1,
        sender: "assistant",
        text: response.text,
        suggestions: response.suggestions,
      },
    ]);

    memoryRef.current = recordMessage(memoryRef.current, "assistant", response.text);
    memoryRef.current = recordTopic(memoryRef.current, response.matchedEntryType);
  };

  const handleSend = () => {
    ask(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleQuickAction = (id: string) => {

    if (id === "resume" && memoryRef.current) {
      window.open("/Rishi_Shrivastava_Resume.pdf", "_blank");
      memoryRef.current = recordResumeDownload(memoryRef.current);
    }

    const query = QUICK_ACTION_QUERIES[id];
    if (query) ask(query, QUICK_ACTION_LABELS[id] ?? id);
  };

  const handleSuggestionClick = (text: string) => {
    ask(text);
  };return (
  <AnimatePresence>
    {open && (
      <>
        {/* Overlay */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm"
        />

        {/* Assistant Panel */}

        <motion.aside
          initial={{ x: 460 }}
          animate={{ x: 0 }}
          exit={{ x: 460 }}
          transition={{
            duration: 0.35,
            ease: "easeOut",
          }}
          className="
            fixed
            top-0
            right-0
            z-[9999]
            flex
            h-[100dvh]
            w-[430px]
            max-w-full
            flex-col
            border-l
            border-orange-500/20
            bg-zinc-950
            shadow-[0_0_60px_rgba(255,120,40,.12)]
          "
        >
          {/* ================= HEADER ================= */}

          <div className="shrink-0 border-b border-white/10 px-6 py-5">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-4">

                <Image
                  src="/images/assistant.png"
                  alt="Assistant"
                  width={54}
                  height={54}
                  className="rounded-full"
                />

                <div>

                  <p className="text-xs uppercase tracking-[0.18em] text-orange-400">
                    AI Assistant
                  </p>

                  <h2 className="mt-1 text-lg font-bold text-white">
                    {chatData.title}
                  </h2>

                  <div className="mt-2 flex items-center gap-2">

                    <span className="h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse" />

                    <span className="text-xs text-zinc-400">
                      Online • Usually replies instantly
                    </span>

                  </div>

                </div>

              </div>

              <button
                onClick={onClose}
                className="
                  rounded-xl
                  p-2
                  text-zinc-400
                  transition
                  hover:bg-zinc-800
                  hover:text-white
                "
              >
                ✕
              </button>

            </div>

          </div>

          {/* ================= CHAT AREA ================= */}

          <div
            ref={scrollRef}
            aria-live="polite"
            className="
              min-h-0
              flex-1
              overflow-y-auto
              px-6
              py-6
            "
          >

            <p className="leading-8 text-zinc-300">
              {chatData.description}
            </p>

            <div className="mt-8">

              <ChatMessages
                messages={messages}
                onSuggestionClick={handleSuggestionClick}
              />

            </div>

            {typing && (
              <TypingIndicator />
            )}

          </div>

          {/* ================= QUICK ACTIONS ================= */}

          <div className="shrink-0 border-t border-white/10 px-6 py-3">

            <QuickActions
              onSelect={handleQuickAction}
            />

          </div>

          {/* ================= INPUT ================= */}

          <div className="shrink-0 border-t border-white/10 px-6 py-4">

            <div className="flex items-end gap-3 rounded-2xl border border-orange-500/20 bg-zinc-900/70 px-4 py-3 transition focus-within:border-orange-400/50">

              <textarea
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about projects, skills, experience..."
                aria-label="Ask the portfolio assistant a question"
                className="max-h-24 flex-1 resize-none bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />

              <button
                onClick={handleSend}
                disabled={!input.trim()}
                data-cursor="Send"
                className="rounded-xl bg-orange-500 p-2 text-white transition disabled:opacity-30 hover:bg-orange-400"
              >
                <Send size={16} />
              </button>

            </div>

          </div>

          {/* ================= FOOTER ================= */}

          <div className="shrink-0 border-t border-white/10 px-6 py-4">

            <p className="text-center text-xs tracking-wide text-zinc-500">

              Portfolio Assistant • Local Knowledge Engine • Version 2.0

            </p>

          </div>

        </motion.aside>
      </>
    )}
  </AnimatePresence>
);

}
