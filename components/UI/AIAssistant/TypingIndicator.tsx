"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center gap-3"
    >
      <Image
        src="/images/assistant.png"
        alt="Assistant"
        width={34}
        height={34}
        className="rounded-full"
      />

      <div className="rounded-2xl bg-zinc-800 px-5 py-4">
        <div className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-orange-400 animate-bounce" />
          <span
            className="h-2 w-2 rounded-full bg-orange-400 animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="h-2 w-2 rounded-full bg-orange-400 animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </motion.div>
  );
}