import FadeUp from "@/components/motion/FadeUp";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  animate?: boolean;
  /** use on dark sections */
  invert?: boolean;
}

/** Section title with an optional eyebrow and description. */
export default function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  animate = true,
  invert,
}: SectionHeaderProps) {
  const Wrapper = animate ? FadeUp : "div";
  return (
    <Wrapper className={className}>
      {eyebrow && (
        <p className={cn(
          "mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]",
          invert ? "text-[#F99F33]" : "text-[#2F6199]",
        )}>
          <span className="h-px w-10 bg-[#F99F33]" />
          {eyebrow}
        </p>
      )}
      <h2 className={cn(
        "font-[family-name:var(--font-sora)] text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.75rem]",
        description && "lg:max-w-[58%]",
        invert ? "text-white" : "text-[#0B1F3A]",
      )}>
        {title}
      </h2>
      {description && (
        <p className={cn(
          "mt-4 text-base leading-relaxed",
          invert ? "text-white/65" : "text-[#5B6B80]",
        )}>
          {description}
        </p>
      )}
    </Wrapper>
  );
}
