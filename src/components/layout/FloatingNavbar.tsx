"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "motion/react";
import { Menu, ChevronDown } from "lucide-react";
import Logo from "@/components/ui/Logo";
import MegaMenu from "@/components/layout/MegaMenu";
import MobileSheet from "@/components/layout/MobileSheet";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { navigation } from "./navigation";

export default function FloatingNavbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeMenu, setActiveMenu] = useState<{
    item: (typeof navigation)[number];
    clicked?: boolean;
  } | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoverName, setHoverName] = useState<string | null>(null);

  const lastScrollY = useRef(0);
  const anchorY = useRef(0);
  const anchorDir = useRef(1);
  const { scrollYProgress } = useScroll();
  // spring-smoothed so the progress line glides instead of stepping
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.6,
    restDelta: 0.0005,
  });

  useEffect(() => {
    // Clear the previous layout's menus when crossing the lg breakpoint.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeMenus = () => {
      setMobileOpen(false);
      setActiveMenu(null);
      setHoverName(null);
    };
    desktop.addEventListener("change", closeMenus);
    return () => desktop.removeEventListener("change", closeMenus);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Scrolled state after 40px
      if (currentScrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Hide on scroll down, show on scroll up. Direction must travel a real
      // distance (anchor based), so tiny smooth-scroll steps never flicker it.
      const dy = currentScrollY - lastScrollY.current;
      if (dy !== 0 && Math.sign(dy) !== Math.sign(anchorDir.current)) {
        anchorDir.current = dy;
        anchorY.current = lastScrollY.current;
      }
      const travelled = currentScrollY - anchorY.current;

      if (currentScrollY < 150) {
        setIsVisible(true);
      } else if (travelled > 90) {
        setIsVisible(false);
        setActiveMenu(null);
      } else if (travelled < -40) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const dropdown = (
    <MegaMenu category={activeMenu?.item.name ?? null} onClose={() => setActiveMenu(null)} />
  );

  return (
    <>
      {/* Scroll progress: thin line fixed to the very top of the screen */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#72A6D9] via-[#F99F33] to-[#F99F33]"
      />
      <motion.header
        initial={{ y: -48, opacity: 0 }}
        animate={isVisible || mobileOpen ? { y: 0, opacity: 1 } : { y: -96, opacity: 0 }}
        transition={{ duration: isVisible ? 0.9 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        onMouseLeave={() => {
          setActiveMenu(null);
          setHoverName(null);
        }}
        className={cn(
          "fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] transition-[max-width] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          isScrolled ? "max-w-[1240px]" : "max-w-[1100px]"
        )}
      >
        <div
          className={cn(
            "relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-full pl-4 pr-3 transition-[height,background-color,box-shadow,border-color] duration-500 sm:gap-4 sm:pl-5 lg:grid-cols-[auto_1fr_auto]",
            isScrolled
              ? "h-[70px] bg-white/45 text-[#0B1F3A] shadow-[0_12px_40px_-12px_rgba(11,31,58,0.25)] backdrop-blur-2xl backdrop-saturate-150 border border-white/60"
              : "h-[76px] bg-white/80 text-[#0B1F3A] border border-[#E3ECF5] backdrop-blur-md shadow-sm"
          )}
        >
          {/* Left: Brand Logo */}
          <Link
            href="/"
            className="flex w-fit max-w-full items-center"
            aria-label="Flytics Home"
          >
            <Logo height={isScrolled ? 38 : 40} className="object-contain object-left" priority />
          </Link>

          {/* Center: Desktop Nav Links */}
          <nav className="hidden items-center justify-center gap-0.5 lg:flex" aria-label="Main Navigation">
            {navigation.map((item) => {
              const isActive = pathname === item.href || item.subItems?.some(
                ({ href }) => pathname === href || pathname.startsWith(href + "/")
              );

              const expanded = activeMenu?.item === item;
              const onMouseEnter = () => {
                setHoverName(item.name);
                if (!expanded) setActiveMenu(item.subItems ? { item } : null);
              };
              const className = cn(
                "relative isolate flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-500",
                isActive ? "text-white" : "text-[#0B1F3A]/80 hover:text-[#0B1F3A]"
              );
              const label = (
                <>
                  {/* hover: soft pill that glides between links */}
                  {hoverName === item.name && !isActive && (
                    <motion.span
                      layoutId="navHover"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#E3EFFB] to-[#F1F6FC]"
                      transition={{ type: "spring", stiffness: 200, damping: 28, mass: 0.9 }}
                    />
                  )}
                  {/* current page: solid capsule that slides to the page you are on */}
                  {isActive && (
                    <motion.span
                      layoutId="navActive"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#0B1F3A] to-[#2F6199] shadow-[0_6px_18px_-6px_rgba(11,31,58,0.55)]"
                      transition={{ type: "spring", stiffness: 170, damping: 26, mass: 1 }}
                    />
                  )}
                  {item.name}
                  {item.subItems && (
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-500",
                        expanded && "rotate-180"
                      )}
                    />
                  )}
                </>
              );

              if (!item.href) {
                return (
                  <div
                    key={item.name}
                    onBlur={(event) => {
                      if (expanded && !event.currentTarget.contains(event.relatedTarget)) setActiveMenu(null);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape" && expanded) {
                        setActiveMenu(null);
                        event.currentTarget.querySelector("button")?.focus();
                      }
                    }}
                  >
                    <button
                      type="button"
                      className={cn(className, "cursor-pointer")}
                      aria-expanded={expanded}
                      onMouseEnter={onMouseEnter}
                      onClick={() => {
                        // A pointer may already have opened the panel on hover.
                        setActiveMenu(expanded && activeMenu.clicked ? null : { item, clicked: true });
                      }}
                    >
                      {label}
                    </button>
                    {/* Keep links next in the tab order and unmount when another menu opens. */}
                    {(!activeMenu || expanded) && dropdown}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onMouseEnter={onMouseEnter}
                  onFocus={() => setActiveMenu(item.subItems ? { item } : null)}
                  onClick={() => setActiveMenu(null)}
                  aria-current={isActive ? "page" : undefined}
                  className={className}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Right: CTA & Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <Button
              href="/contact"
              variant="primary"
              size="sm"
              className="text-xs sm:text-sm font-semibold whitespace-nowrap shadow-md shadow-[#F99F33]/20"
            >
              Contact Us
            </Button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8F1FA] text-[#0B1F3A] transition-colors hover:bg-[#72A6D9]/30 lg:hidden"
              aria-label="Open mobile navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {(!activeMenu || activeMenu.item.href) && dropdown}
        </div>
      </motion.header>

      {/* Mobile Drawer Sheet */}
      <MobileSheet isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
