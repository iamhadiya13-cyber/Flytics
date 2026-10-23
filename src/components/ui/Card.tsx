"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className,
  hover = true,
}: CardProps) {
  if (!hover) {
    return (
      <div
        className={cn(
          "rounded-[20px] border border-[#E3ECF5] bg-white p-6 shadow-[0_10px_30px_-12px_rgba(11,31,58,0.25)]",
          className
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4, borderColor: "#72A6D9" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "rounded-[20px] border border-[#E3ECF5] bg-white p-6 shadow-[0_10px_30px_-12px_rgba(11,31,58,0.25)] transition-shadow hover:shadow-[0_16px_40px_-12px_rgba(11,31,58,0.3)]",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
