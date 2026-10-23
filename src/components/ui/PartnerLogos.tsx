import { cn } from "@/lib/utils";

/**
 * Text wordmarks for the partner strip. Swap these for the official,
 * brand-approved SVG files (public/partners/) once the partner badges are
 * supplied; keep the same names and sizes.
 */
interface MarkProps {
  className?: string;
}

export function OracleMark({ className }: MarkProps) {
  return (
    <span
      className={cn(
        "font-[family-name:var(--font-sora)] text-2xl font-extrabold tracking-[0.18em] text-[#C74634]",
        className
      )}
    >
      ORACLE
    </span>
  );
}

export function DatabricksMark({ className }: MarkProps) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <path d="M12 2 2 7.5l10 5.5 10-5.5L12 2Z" fill="#FF3621" />
        <path d="m2 11.5 10 5.5 10-5.5" stroke="#FF3621" strokeWidth="2" fill="none" />
        <path d="m2 16 10 5.5L22 16" stroke="#FF3621" strokeWidth="2" fill="none" />
      </svg>
      <span className="font-[family-name:var(--font-sora)] text-2xl font-bold tracking-tight text-[#0B1F3A]">
        databricks
      </span>
    </span>
  );
}

export function ClaudeMark({ className }: MarkProps) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
        <g stroke="#D97757" strokeWidth="2.4" strokeLinecap="round">
          <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
        </g>
      </svg>
      <span className="font-[family-name:var(--font-sora)] text-2xl font-bold tracking-tight text-[#0B1F3A]">
        Claude
      </span>
    </span>
  );
}
