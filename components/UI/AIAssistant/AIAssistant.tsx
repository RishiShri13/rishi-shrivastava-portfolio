"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { HERO_INTRO_EVENT } from "@/components/Hero/Hero";
import AssistantPanel from "./AssistantPanel";

export default function AIAssistant() {
  const [show, setShow] = useState(false);
  const [showBubble, setShowBubble] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    let showTimer: ReturnType<typeof setTimeout>;
    let hideTimer: ReturnType<typeof setTimeout>;

    const handleStart = () => {
      setShow(true);

      showTimer = setTimeout(() => {
        setShowBubble(true);
      }, 1200);

      hideTimer = setTimeout(() => {
        setShowBubble(false);
      }, 6000);
    };

    window.addEventListener(HERO_INTRO_EVENT, handleStart);

    return () => {
      window.removeEventListener(HERO_INTRO_EVENT, handleStart);
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!show) return null;

  return (
    <>
      {/* Assistant Drawer */}

      <AssistantPanel
        open={chatOpen}
        onClose={() => setChatOpen(false)}
      />

      {/* Floating Avatar */}

      <motion.div
        className="fixed bottom-8 right-8 z-[9997]"
        initial={{
          x: 120,
          opacity: 0,
          scale: 0.5,
        }}
        animate={{
          x: 0,
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 0.8,
          type: "spring",
          stiffness: 120,
        }}
      >
        {/* Greeting Bubble */}

        <AnimatePresence>
          {showBubble && !chatOpen && (
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 15,
                scale: 0.9,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
                absolute
                bottom-full
                right-0
                mb-4
                w-72
                rounded-2xl
                border
                border-orange-500/20
                bg-zinc-900/95
                p-5
                backdrop-blur-xl
                shadow-2xl
              "
            >
              <p className="font-semibold text-orange-400">
                👋 Hi!
              </p>

              <h3 className="mt-2 text-lg font-bold text-white">
                I&apos;m Rishi&apos;s AI Assistant
              </h3>

              <p className="mt-2 text-sm leading-7 text-zinc-300">
                Ask me anything about Rishi&apos;s AI projects,
                skills, internships, hackathons,
                resume, certifications, or career journey.
              </p>

              <div
                className="
                  absolute
                  -bottom-2
                  right-8
                  h-4
                  w-4
                  rotate-45
                  border-r
                  border-b
                  border-orange-500/20
                  bg-zinc-900
                "
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Animation */}

        <motion.div
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Avatar */}

          <motion.div
            whileHover={{
              scale: 1.05,
            }}
            whileTap={{
              scale: 0.95,
            }}
            transition={{
              type: "spring",
              stiffness: 400,
              damping: 20,
            }}
            onClick={() => setChatOpen(!chatOpen)}
            className="
              relative
              cursor-pointer
              rounded-full
              border
              border-orange-500/20
              bg-white/5
              p-3
              backdrop-blur-xl
              shadow-2xl
            "
          >
            {/* Animated Glow */}

            <motion.div
              className="
                absolute
                inset-0
                -z-10
                rounded-full
                bg-orange-500/30
                blur-2xl
              "
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
              }}
            />

            <Image
              src="/images/assistant.png"
              alt="AI Assistant"
              width={90}
              height={90}
              draggable={false}
              className="rounded-full select-none pointer-events-none"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </>
  );
}