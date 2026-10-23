"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { DURATION, EASE_OUT, REVEAL_Y } from "@/lib/motion";

interface FadeUpProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
}

export default function FadeUp({
  children,
  className,
  delay = 0,
  once = true,
}: FadeUpProps) {
  return (
    <motion.div
      initial={{ y: REVEAL_Y, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ margin: "-80px", once }}
      transition={{
        duration: DURATION.reveal,
        delay,
        ease: EASE_OUT,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
