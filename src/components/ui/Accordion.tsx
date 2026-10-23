"use client";

import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

export interface AccordionItem {
  id: string;
  /** main header, always visible */
  title: string;
  /** small line under the title, always visible (optional) */
  summary?: string;
  /** small label on the right of the header, e.g. a tag or metric (optional) */
  meta?: string;
  /** hidden content, revealed on click */
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  /** id of the item opened on first render (none by default) */
  defaultOpenId?: string;
  /** allow several rows open at once */
  multiple?: boolean;
  /** show 01, 02 ... in front of each title */
  numbered?: boolean;
  /** use on dark backgrounds */
  invert?: boolean;
  className?: string;
}

/**
 * FAQ-style disclosure list. Hairline rows, big title, a plus that turns into
 * a cross, and content that unfolds slowly (height + fade). No boxes.
 */
export default function Accordion({
  items,
  defaultOpenId,
  multiple = false,
  numbered = true,
  invert = false,
  className,
}: AccordionProps) {
  const base = useId();
  const [open, setOpen] = useState<string[]>(defaultOpenId ? [defaultOpenId] : []);

  const toggle = (id: string) =>
    setOpen((cur) =>
      cur.includes(id)
        ? cur.filter((x) => x !== id)
        : multiple
        ? [...cur, id]
        : [id]
    );

  return (
    <ul
      className={cn(
        "border-t",
        invert ? "border-white/20" : "border-[#0B1F3A]/15",
        className
      )}
    >
      {items.map((item, idx) => {
        const isOpen = open.includes(item.id);
        const panelId = `${base}-${item.id}-panel`;
        const buttonId = `${base}-${item.id}-btn`;
        return (
          <li
            key={item.id}
            className={cn("border-b", invert ? "border-white/20" : "border-[#0B1F3A]/15")}
          >
            <h3 className="!text-base">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="group flex w-full items-center gap-4 py-6 text-left sm:gap-6 sm:py-7"
              >
                {numbered && (
                  <span className="w-8 shrink-0 font-[family-name:var(--font-sora)] text-sm font-semibold text-[#F99F33]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block font-[family-name:var(--font-sora)] text-xl font-bold leading-snug transition-[color,transform] duration-500 group-hover:translate-x-1.5 sm:text-2xl",
                      invert ? "text-white" : "text-[#0B1F3A]",
                      isOpen && (invert ? "text-[#F99F33]" : "text-[#2F6199]")
                    )}
                  >
                    {item.title}
                  </span>
                  {item.summary && (
                    <span
                      className={cn(
                        "mt-1.5 block text-sm font-normal",
                        invert ? "text-white/60" : "text-[#5B6B80]"
                      )}
                    >
                      {item.summary}
                    </span>
                  )}
                </span>
                {item.meta && (
                  <span
                    className={cn(
                      "hidden shrink-0 text-xs font-semibold uppercase tracking-widest sm:block",
                      invert ? "text-white/50" : "text-[#5B6B80]"
                    )}
                  >
                    {item.meta}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500",
                    invert ? "border-white/30 text-white" : "border-[#0B1F3A]/25 text-[#0B1F3A]",
                    "group-hover:border-[#F99F33] group-hover:text-[#F99F33]",
                    isOpen && "rotate-45 border-[#F99F33] bg-[#F99F33] !text-[#0B1F3A]"
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    height: { duration: 0.7, ease: EASE_OUT },
                    opacity: { duration: 0.5, delay: isOpen ? 0.1 : 0 },
                  }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      "pb-9 pl-0 text-[0.9375rem] leading-relaxed sm:pl-14 sm:pr-16",
                      invert ? "text-white/75" : "text-[#5B6B80]"
                    )}
                  >
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
