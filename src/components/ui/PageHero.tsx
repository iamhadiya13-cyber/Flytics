import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import FadeUp from "@/components/motion/FadeUp";
import PageHeroBackground from "@/components/ui/PageHeroBackground";
import { cn } from "@/lib/utils";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  compact?: boolean;
  title: ReactNode;
  description?: string;
  crumbs?: Crumb[];
  /** buttons / extra content under the description */
  children?: ReactNode;
  /** optional right-hand visual or key facts (lg: 5 cols) */
  aside?: ReactNode;
}

/**
 * Shared hero for every inner page: dark aurora band, breadcrumb, big left
 * aligned title, optional aside. No boxes. Always starts below the floating
 * navbar (pt-36).
 */
export default function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  aside,
  compact = false,
}: PageHeroProps) {
  return (
    <section className={cn(
      "relative isolate overflow-hidden text-white",
      compact ? "pb-10 pt-28 sm:pb-12 sm:pt-32" : "pb-16 pt-36 lg:pb-24 lg:pt-44",
    )}>
      <PageHeroBackground />

      <div className="mx-auto grid max-w-[1200px] gap-12 px-4 md:px-8 lg:grid-cols-12 lg:items-end">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-9"}>
          {crumbs && crumbs.length > 0 && (
            <FadeUp>
              <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center gap-1.5 text-xs text-white/55", compact ? "mb-5" : "mb-8")}>
                <Link href="/" className="link-underline hover:text-white">Home</Link>
                {crumbs.map((c) => (
                  <span key={c.label} className="flex items-center gap-1.5">
                    <ChevronRight className="h-3 w-3" />
                    {c.href ? (
                      <Link href={c.href} className="link-underline hover:text-white">{c.label}</Link>
                    ) : (
                      <span className="text-[#F99F33]">{c.label}</span>
                    )}
                  </span>
                ))}
              </nav>
            </FadeUp>
          )}
          <FadeUp delay={0.1}>
            {eyebrow && (
              <p className={cn("flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F99F33]", compact ? "mb-3" : "mb-5")}>
                <span className="h-px w-10 bg-[#F99F33]" />
                {eyebrow}
              </p>
            )}
            <h1 className="text-[length:clamp(2.1rem,4.6vw,3.8rem)] font-[family-name:var(--font-sora)] font-extrabold leading-[1.1] tracking-tight text-white">
              {title}
            </h1>
          </FadeUp>
          {description && (
            <FadeUp delay={0.2}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                {description}
              </p>
            </FadeUp>
          )}
          {children && (
            <FadeUp delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-4">{children}</div>
            </FadeUp>
          )}
        </div>
        {aside && (
          <FadeUp delay={0.3} className="lg:col-span-5">
            {aside}
          </FadeUp>
        )}
      </div>
    </section>
  );
}
