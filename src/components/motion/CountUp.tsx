"use client";

import { useEffect, useRef } from "react";
import { useInView, animate } from "motion/react";
import { DURATION } from "@/lib/motion";

interface CountUpProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export default function CountUp({
  end,
  duration = DURATION.counter,
  suffix = "",
  prefix = "",
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current || !ref.current) return;
    hasAnimated.current = true;

    const node = ref.current;
    const isDecimal = end % 1 !== 0;
    const decimalPlaces = isDecimal
      ? end.toString().split(".")[1]?.length ?? 1
      : 0;

    const controls = animate(0, end, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(value) {
        node.textContent = `${prefix}${
          isDecimal ? value.toFixed(decimalPlaces) : Math.round(value)
        }${suffix}`;
      },
    });

    return () => controls.stop();
  }, [isInView, end, duration, suffix, prefix]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}
