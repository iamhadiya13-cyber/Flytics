import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import FadeUp from "@/components/motion/FadeUp";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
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
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#071A33] pb-16 pt-36 text-white lg:pb-24 lg:pt-44">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-[#2F6199]/55 blur-[120px] motion-safe:animate-aurora" />
        <div className="absolute -bottom-40 right-[-8%] h-[460px] w-[460px] rounded-full bg-[#72A6D9]/20 blur-[120px] motion-safe:animate-aurora [animation-direction:alternate-reverse]" />
        <div
          className="absolute inset-0 opacity-[0.14] [mask-image:radial-gradient(ellipse_at_25%_20%,#000,transparent_70%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(114,166,217,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(114,166,217,.35) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-[1200px] gap-12 px-4 md:px-8 lg:grid-cols-12 lg:items-end">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-9"}>
          {crumbs && crumbs.length > 0 && (
            <FadeUp>
              <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-white/55">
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
            <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F99F33]">
              <span className="h-px w-10 bg-[#F99F33]" />
              {eyebrow}
            </p>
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
