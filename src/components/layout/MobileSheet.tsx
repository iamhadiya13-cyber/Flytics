"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowRight, Plus } from "lucide-react";
import Button from "@/components/ui/Button";
import { LogoPlate } from "@/components/ui/Logo";
import { EASE_OUT } from "@/lib/motion";

interface MobileSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  {
    title: "Services",
    href: "/solutions",
    subItems: [
      { title: "Data Engineering", href: "/solutions/data-engineering" },
      { title: "Analytics & Business Intelligence", href: "/solutions/analytics-business-intelligence" },
      { title: "Data Integration", href: "/solutions/data-integration" },
      { title: "Machine Learning & AI", href: "/solutions/machine-learning-ai" },
    ],
  },
  { title: "Case Studies", href: "/work" },
  {
    title: "Platforms",
    href: "/platforms",
    subItems: [
      { title: "Oracle", href: "/platforms/oracle" },
      { title: "Databricks", href: "/platforms/databricks" },
    ],
  },
  {
    title: "Industries",
    href: "/industries",
    subItems: [
      { title: "Manufacturing", href: "/industries/manufacturing" },
      { title: "Pharma & Life Sciences", href: "/industries/pharma" },
      { title: "Utilities", href: "/industries/utilities" },
      { title: "Retail & CPG", href: "/industries/retail-cpg" },
    ],
  },
  {
    title: "Company",
    href: "/about",
    subItems: [
      { title: "Who We Are", href: "/about#who-we-are" },
      { title: "Our Story", href: "/about#story" },
      { title: "Leadership", href: "/leadership" },
      { title: "Careers", href: "/careers" },
      { title: "Apply for a role", href: "/careers/apply" },
      { title: "Contact", href: "/contact" },
    ],
  },
  { title: "Insights", href: "/insights" },
];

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
              {navLinks.map((link, idx) => {
                const open = expanded === link.title;
                return (
                  <motion.li
                    key={link.title}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + idx * 0.07, duration: 0.7, ease: EASE_OUT }}
                    className="border-b border-white/15"
                  >
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        onClick={onClose}
                        className="flex flex-1 items-baseline gap-4 py-4 font-[family-name:var(--font-sora)] text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F99F33]"
                      >
                        <span className="w-6 text-xs font-semibold text-[#F99F33]">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        {link.title}
                      </Link>
                      {link.subItems && (
                        <button
                          type="button"
                          onClick={() => setExpanded(open ? null : link.title)}
                          aria-expanded={open}
                          aria-label={`Show ${link.title} pages`}
                          className={
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-500 " +
                            (open
                              ? "rotate-45 border-[#F99F33] bg-[#F99F33] text-[#0B1F3A]"
                              : "border-white/25 text-white")
                          }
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
                          className="overflow-hidden pl-10"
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
                          <li className="pb-4" />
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
              Request an Assessment
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
