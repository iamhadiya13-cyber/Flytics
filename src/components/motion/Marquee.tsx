"use client";

import { cn } from "@/lib/utils";
import type { ReactNode, CSSProperties } from "react";

interface MarqueeProps {
  children: ReactNode;
  speed?: number;
  pauseOnHover?: boolean;
  direction?: "left" | "right";
  className?: string;
}

export default function Marquee({
  children,
  speed = 40,
  pauseOnHover = true,
  direction = "left",
  className,
}: MarqueeProps) {
  const animationDirection = direction === "left" ? "normal" : "reverse";

  return (
    <div
      className={cn(
        "group relative flex gap-[var(--gap)] overflow-hidden [--gap:1rem]",
        className
      )}
      role="marquee"
      aria-label="Scrolling content"
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          className={cn(
            "flex shrink-0 items-center gap-[var(--gap)] motion-safe:animate-marquee",
            pauseOnHover && "group-hover:[animation-play-state:paused]"
          )}
          style={
            {
              "--marquee-duration": `${speed}s`,
              animationDirection,
            } as CSSProperties
          }
          aria-hidden={i === 1}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
