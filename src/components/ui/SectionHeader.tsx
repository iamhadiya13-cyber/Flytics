import FadeUp from "@/components/motion/FadeUp";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  /** use on dark sections */
  invert?: boolean;
}

/** Editorial header: eyebrow with a rule, big title left, short text right. */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  invert,
}: SectionHeaderProps) {
  return (
    <FadeUp className={cn("grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12", className)}>
      <div className="lg:col-span-7">
        <p
          className={cn(
            "mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]",
            invert ? "text-[#F99F33]" : "text-[#2F6199]"
          )}
        >
          <span className="h-px w-10 bg-[#F99F33]" />
          {eyebrow}
        </p>
        <h2
          className={cn(
            "font-[family-name:var(--font-sora)] text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]",
            invert ? "text-white" : "text-[#0B1F3A]"
          )}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={cn(
            "text-base leading-relaxed lg:col-span-5 lg:pb-1",
            invert ? "text-white/65" : "text-[#5B6B80]"
          )}
        >
          {description}
        </p>
      )}
    </FadeUp>
  );
}
