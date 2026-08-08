"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { renderMarkdown } from "@/lib/ai/markdown-renderer";

interface Props {
  text: string;
  sender: "assistant" | "user";
}

export default function ChatMessage({
  text,
  sender,
}: Props) {
  const isAssistant = sender === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isAssistant ? "justify-start" : "justify-end"}`}
    >
      {isAssistant ? (
        <div className="flex items-start gap-3 max-w-full">
          <Image
            src="/images/assistant.png"
            alt="Assistant"
            width={34}
            height={34}
            className="rounded-full mt-1 shrink-0"
          />

          <div className="max-w-[280px] rounded-2xl rounded-tl-md bg-zinc-800 px-5 py-4 text-sm text-white shadow-lg">
            {renderMarkdown(text)}
          </div>
        </div>
      ) : (
        <div className="max-w-[280px] rounded-2xl rounded-tr-md bg-orange-500 px-5 py-4 text-sm leading-7 text-white whitespace-pre-line shadow-lg">
          {text}
        </div>
      )}
    </motion.div>
  );
}