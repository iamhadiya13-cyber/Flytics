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

const mainNavItems = [
  { name: "Services", href: "/solutions", hasMenu: true },
  { name: "Case Studies", href: "/work", hasMenu: false },
  { name: "Platforms", href: "/platforms", hasMenu: true },
  { name: "Industries", href: "/industries", hasMenu: true },
  { name: "Company", href: "/about", hasMenu: true },
  { name: "Insights", href: "/insights", hasMenu: false },
];

export default function FloatingNavbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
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

  // Determine if on dark hero (e.g. Home page top or dark sections)
  const isDarkHero = pathname === "/" && !isScrolled;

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
            "relative grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-full pl-5 pr-3 transition-[height,background-color,box-shadow,border-color] duration-500",
            isScrolled
              ? "h-[70px] bg-white/45 text-[#0B1F3A] shadow-[0_12px_40px_-12px_rgba(11,31,58,0.25)] backdrop-blur-2xl backdrop-saturate-150 border border-white/60"
              : isDarkHero
              ? "h-[76px] bg-white/5 text-white border border-white/20 backdrop-blur-md"
              : "h-[76px] bg-white/80 text-[#0B1F3A] border border-[#E3ECF5] backdrop-blur-md shadow-sm"
          )}
        >
          {/* Left: Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 font-[family-name:var(--font-sora)] font-bold tracking-tight"
            aria-label="Flytics Home"
          >
            <span
              className={cn(
                "inline-flex items-center rounded-full transition-all duration-500",
                isDarkHero ? "bg-white px-3 py-1" : "py-0"
              )}
            >
              <Logo height={isScrolled ? 38 : 40} priority />
            </span>
          </Link>

          {/* Center: Desktop Nav Links */}
          <nav className="hidden items-center justify-center gap-0.5 lg:flex" aria-label="Main Navigation">
            {mainNavItems.map((item) => {
              const isActive =
                item.name === "Company"
                  ? ["/about", "/leadership", "/careers", "/contact"].some((h) => pathname.startsWith(h))
                  : pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              const light = isScrolled || !isDarkHero;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onMouseEnter={() => {
                    setHoverName(item.name);
                    setActiveMenu(item.hasMenu ? item.name : null);
                  }}
                  onFocus={() => setActiveMenu(item.hasMenu ? item.name : null)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative isolate flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-500",
                    isActive
                      ? light ? "text-white" : "text-[#0B1F3A]"
                      : light ? "text-[#0B1F3A]/80 hover:text-[#0B1F3A]" : "text-white/75 hover:text-white"
                  )}
                >
                  {/* hover: soft pill that glides between links */}
                  {hoverName === item.name && !isActive && (
                    <motion.span
                      layoutId="navHover"
                      className={cn(
                        "absolute inset-0 -z-10 rounded-full",
                        light ? "bg-gradient-to-r from-[#E3EFFB] to-[#F1F6FC]" : "bg-white/15"
                      )}
                      transition={{ type: "spring", stiffness: 200, damping: 28, mass: 0.9 }}
                    />
                  )}
                  {/* current page: solid capsule that slides to the page you are on */}
                  {isActive && (
                    <motion.span
                      layoutId="navActive"
                      className={cn(
                        "absolute inset-0 -z-10 rounded-full",
                        light
                          ? "bg-gradient-to-r from-[#0B1F3A] to-[#2F6199] shadow-[0_6px_18px_-6px_rgba(11,31,58,0.55)]"
                          : "bg-white shadow-[0_6px_18px_-6px_rgba(255,255,255,0.4)]"
                      )}
                      transition={{ type: "spring", stiffness: 170, damping: 26, mass: 1 }}
                    />
                  )}
                  {item.name}
                  {item.hasMenu && (
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-500",
                        activeMenu === item.name && "rotate-180"
                      )}
                    />
                  )}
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
              Request Assessment
            </Button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full transition-colors lg:hidden",
                isScrolled || !isDarkHero
                  ? "bg-[#E8F1FA] text-[#0B1F3A] hover:bg-[#72A6D9]/30"
                  : "bg-white/10 text-white hover:bg-white/20"
              )}
              aria-label="Open mobile navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          <MegaMenu category={activeMenu} onClose={() => setActiveMenu(null)} />
        </div>
      </motion.header>

      {/* Mobile Drawer Sheet */}
      <MobileSheet isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
