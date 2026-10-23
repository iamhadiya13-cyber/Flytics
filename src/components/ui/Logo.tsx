import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** height in px; width follows the 2802x998 aspect ratio of logo_03.png */
  height?: number;
  priority?: boolean;
}

/**
 * The one and only Flytics logo: /public/brand/logo_03.png (supplied by the
 * client). Never recolour, redraw or replace it. On dark backgrounds place it
 * on a white plate (see `LogoPlate`).
 */
export default function Logo({ className, height = 40, priority }: LogoProps) {
  const width = Math.round(height * (2802 / 998));
  return (
    <Image
      src="/brand/logo_03.png"
      alt="Flytics - Ease of Business Decision"
      width={width}
      height={height}
      priority={priority}
      className={cn("w-auto select-none", className)}
      style={{ height, width: "auto" }}
    />
  );
}

/** White rounded plate so the navy wordmark stays readable on dark sections. */
export function LogoPlate({ height = 36, className }: LogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm",
        className
      )}
    >
      <Logo height={height} />
    </span>
  );
}
