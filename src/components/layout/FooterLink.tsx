"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface FooterLinkProps {
  href: string;
  className: string;
  children: ReactNode;
  "aria-label"?: string;
}

export default function FooterLink({ href, ...props }: FooterLinkProps) {
  return (
    <Link
      {...props}
      href={href}
      onNavigate={(event) => {
        const { pathname, search, hash } = window.location;
        if (pathname !== href) return;

        // Let Next.js clear a fragment or query string when the URL changes.
        if (!search && !hash) event.preventDefault();
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }}
    />
  );
}
