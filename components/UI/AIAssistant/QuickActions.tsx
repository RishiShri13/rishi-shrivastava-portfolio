"use client";

import { motion } from "framer-motion";
import { quickActions } from "./assistantData";

interface QuickActionsProps {
  onSelect: (id: string) => void;
}

export default function QuickActions({
  onSelect,
}: QuickActionsProps) {
  const handleClick = (
    id: string,
    section: string
  ) => {
    // Update chat history
    onSelect(id);

    // Open Resume
    if (id === "resume") {
      window.open("/Rishi_Shrivastava_Resume.pdf", "_blank");
      return;
    }

    // Scroll to section
    const element = document.getElementById(section);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="flex flex-wrap gap-2">

      {quickActions.map((item) => (

        <motion.button
          key={item.id}
          whileHover={{
            scale: 1.04,
            y: -1,
          }}
          whileTap={{
            scale: 0.96,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 18,
          }}
          onClick={() =>
            handleClick(item.id, item.section)
          }
          data-cursor={item.title}
          className="
            inline-flex
            items-center
            gap-1.5
            rounded-full
            border
            border-orange-500/20
            bg-zinc-900/70
            px-3
            py-1.5
            text-[11px]
            font-medium
            text-zinc-300
            backdrop-blur-xl
            transition-all
            hover:border-orange-400/40
            hover:bg-zinc-800
            hover:text-white
            hover:shadow-[0_0_16px_rgba(255,120,40,.16)]
          "
        >
          <span className="text-sm leading-none">{item.icon}</span>
          <span>{item.title}</span>
        </motion.button>

      ))}

    </div>
  );
}