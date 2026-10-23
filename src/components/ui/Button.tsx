"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { DURATION } from "@/lib/motion";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  href?: string;
}

type ButtonProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps>;

const variantStyles: Record<Variant, string> = {
  primary:
    "btn-shine bg-[#F99F33] text-[#0B1F3A] hover:bg-[#E5871A] font-semibold shadow-sm",
  secondary:
    "bg-[#2F6199] text-white hover:bg-[#1B3F6B] font-semibold shadow-sm",
  ghost:
    "border border-current bg-transparent hover:bg-[#E8F1FA] font-medium",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3 text-base",
};

const MotionLink = motion.create(Link);

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      children,
      className,
      href,
      ...rest
    },
    ref
  ) => {
    const classes = cn(
      "inline-flex items-center justify-center gap-2 rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6199] disabled:pointer-events-none disabled:opacity-50",
      variantStyles[variant],
      sizeStyles[size],
      className
    );

    if (href) {
      return (
        <MotionLink
          href={href}
          className={classes}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: DURATION.ui }}
        >
          {children}
        </MotionLink>
      );
    }

    return (
      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: DURATION.ui }}
        className={classes}
        ref={ref}
        {...(rest as HTMLMotionProps<"button">)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
export default Button;
