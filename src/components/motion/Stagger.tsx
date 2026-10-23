"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Children, type ReactNode } from "react";
import { DURATION, EASE_OUT, REVEAL_Y, STAGGER } from "@/lib/motion";

interface StaggerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

const containerVariants = {
  hidden: {},
  visible: (staggerDelay: number) => ({
    transition: {
      staggerChildren: staggerDelay,
    },
  }),
};

const itemVariants = {
  hidden: { y: REVEAL_Y, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: DURATION.reveal,
      ease: EASE_OUT,
    },
  },
};

export default function Stagger({
  children,
  className,
  staggerDelay = STAGGER.list,
}: StaggerProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ margin: "-80px", once: true }}
      custom={staggerDelay}
      className={cn(className)}
    >
      {Children.map(children, (child) => (
        <motion.div variants={itemVariants}>{child}</motion.div>
      ))}
    </motion.div>
  );
}
