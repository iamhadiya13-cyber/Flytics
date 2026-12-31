import { ArrowUpRight } from "lucide-react";
import FooterLink from "./FooterLink";

export default function ContactCta({ label }: { label: string }) {
  return (
    <FooterLink
      href="/contact"
      className="inline-flex items-center gap-1.5 rounded-full bg-[#F99F33] px-5 py-2.5 text-xs font-bold text-[#0B1F3A] transition-colors duration-300 hover:bg-[#E5871A]"
    >
      {label}
      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
    </FooterLink>
  );
}
