"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Plus } from "lucide-react";
import Button from "@/components/ui/Button";
import { LogoPlate } from "@/components/ui/Logo";
import { EASE_OUT } from "@/lib/motion";
import { navigation } from "./navigation";

interface MobileSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileSheet({ isOpen, onClose }: MobileSheetProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  // Lock body scroll and handle Esc key
  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence onExitComplete={() => setExpanded(null)}>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="fixed inset-0 z-[100] flex flex-col overflow-hidden bg-[#071A33]"
        >
          {/* soft glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2F6199]/50 blur-[90px]"
          />

          {/* Header */}
          <div className="relative flex h-20 shrink-0 items-center justify-between px-5">
            <Link href="/" onClick={onClose} aria-label="Flytics home">
              <LogoPlate height={32} />
            </Link>
            <button
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-[#F99F33] hover:text-[#F99F33]"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Links */}
          <nav className="relative flex-1 overflow-y-auto px-5 pb-6 pt-2" aria-label="Mobile navigation">
            <ul className="border-t border-white/15">
              {navigation.map((link, idx) => {
                const open = expanded === link.name;
                const toggle = () => setExpanded(open ? null : link.name);
                const labelClass = "flex flex-1 items-baseline gap-4 py-4 font-[family-name:var(--font-sora)] text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F99F33]";
                const label = (
                  <>
                    <span aria-hidden="true" className="w-6 text-xs font-semibold text-[#F99F33]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    {link.name}
                  </>
                );
                const toggleClass =
                  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 " +
                  (open ? "rotate-45 border-[#F99F33] bg-[#F99F33] text-[#0B1F3A]" : "border-white/25 text-white");
                return (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + idx * 0.07, duration: 0.7, ease: EASE_OUT }}
                    className="border-b border-white/15"
                  >
                    <div className="flex items-center">
                      {link.href ? (
                        <Link href={link.href} onClick={onClose} className={labelClass}>
                          {label}
                        </Link>
                      ) : (
                        <button type="button" className="flex w-full items-center" onClick={toggle} aria-expanded={open}>
                          <span className={labelClass}>{label}</span>
                          <span className={toggleClass}>
                            <Plus aria-hidden="true" className="h-4 w-4" />
                          </span>
                        </button>
                      )}
                      {link.href && link.subItems && (
                        <button
                          type="button"
                          onClick={toggle}
                          aria-expanded={open}
                          aria-label={`Show ${link.name} pages`}
                          className={toggleClass}
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {link.subItems && open && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.6, ease: EASE_OUT }}
                          className="overflow-hidden pl-10 [&>li:last-child]:pb-4"
                        >
                          {link.subItems.map((sub) => (
                            <li key={sub.href}>
                              <Link
                                href={sub.href}
                                onClick={onClose}
                                className="flex items-center gap-3 py-2.5 text-base text-[#72A6D9] transition-colors duration-300 hover:text-white"
                              >
                                <span className="h-px w-4 bg-[#F99F33]" />
                                {sub.title}
                              </Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {/* CTA */}
          <div className="relative shrink-0 border-t border-white/15 p-5">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full text-center"
              onClick={onClose}
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
