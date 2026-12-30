"use client";

import { cn } from "@/lib/utils";
import type { ReactNode, CSSProperties } from "react";

interface MarqueeProps {
  children: ReactNode;
  duplicate?: ReactNode;
  speed?: number;
  pauseOnHover?: boolean;
  direction?: "left" | "right";
  className?: string;
  trackClassName?: string;
}

export default function Marquee({
  children,
  duplicate,
  speed = 40,
  pauseOnHover = true,
  direction = "left",
  className,
  trackClassName,
}: MarqueeProps) {
  const animationDirection = direction === "left" ? "normal" : "reverse";

  return (
    <div
      className={cn(
        "group relative flex gap-[var(--gap)] overflow-hidden [--gap:1rem] has-[:focus-visible]:overflow-x-auto",
        className
      )}
      role="marquee"
      aria-label="Scrolling content"
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          className={cn(
            "flex shrink-0 items-center gap-[var(--gap)] motion-safe:animate-marquee group-focus-within:[animation-play-state:paused] group-has-[:focus-visible]:animate-none!",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
            i === 1 && "motion-reduce:hidden group-has-[:focus-visible]:hidden",
            trackClassName,
          )}
          style={
            {
              "--marquee-duration": `${speed}s`,
              animationDirection,
            } as CSSProperties
          }
          aria-hidden={i === 1}
          inert={i === 1 && duplicate === undefined}
        >
          {i === 1 ? duplicate ?? children : children}
        </div>
      ))}
    </div>
  );
}
