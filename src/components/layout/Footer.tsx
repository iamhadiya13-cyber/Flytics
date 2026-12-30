import FooterLink from "./FooterLink";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import LinkedinIcon from "@/components/ui/LinkedinIcon";
import InstagramIcon from "@/components/ui/InstagramIcon";
import { LogoPlate } from "@/components/ui/Logo";
import CurrentYear from "@/components/ui/CurrentYear";
import { businessEmail } from "@/content/contact";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Solution", href: "/solutions" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
];

const offices = [
  {
    country: "India",
    company: "Figurative Analytics Pvt. Ltd.",
    address: "C-1305, Ganesh Glory 11, Jagatpur Road, Ahmedabad 382470",
  },
  {
    country: "USA",
    company: "Figurative Analytics LLC",
    address: "16192 Coastal Hwy, Lewes, Delaware 19958",
  },
];

const headingClass =
  "font-[family-name:var(--font-sora)] text-xs font-semibold uppercase tracking-[0.18em] text-[#72A6D9]";
const linkClass = "link-underline inline-block text-sm text-white/70 hover:text-white focus-visible:text-white";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#0B1F3A] to-[#06142A] text-white">
      {/* thin brand accent line */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#2F6199] via-[#72A6D9] to-[#F99F33]"
      />

      <div className="mx-auto max-w-[1200px] px-4 pt-10 md:px-8">
        <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-[minmax(0,1fr)_max-content] lg:grid-cols-[minmax(0,4fr)_minmax(0,1.35fr)_minmax(0,5fr)] lg:gap-x-10 xl:gap-x-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <FooterLink href="/" aria-label="Flytics home" className="w-fit">
              <LogoPlate height={58} />
            </FooterLink>
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              Flytics turns your data into clear visual insights with cloud technology,
              helping you work more efficiently, compete stronger and grow faster.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.linkedin.com/company/flytics/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-[#2F6199]"
                aria-label="Flytics on LinkedIn"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/flytics_03/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-[#2F6199]"
                aria-label="Flytics on Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <FooterLink
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F99F33] px-5 py-2.5 text-xs font-bold text-[#0B1F3A] transition-colors duration-300 hover:bg-[#E5871A]"
              >
                Have a Data Challenge? Let&apos;s talk.
                <ArrowUpRight className="h-3.5 w-3.5" />
              </FooterLink>
            </div>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-col gap-2">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <FooterLink href={l.href} className={linkClass}>
                    {l.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Offices */}
          <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-1">
            <h3 className={headingClass}>Global Offices</h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {offices.map(({ country, company, address }) => (
                <address key={country} className="text-xs not-italic leading-relaxed">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address}, ${country}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 text-white/70 hover:text-white focus-visible:text-white"
                  >
                    <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#F99F33]" />
                    <span>
                      <span className="block text-sm font-semibold text-white">{country}</span>
                      <span className="block">{company}</span>
                      <span className="underline decoration-white/40 underline-offset-2">{address}</span>
                    </span>
                  </a>
                </address>
              ))}
            </div>
            <a
              href={`mailto:${businessEmail}`}
              className="link-underline inline-flex w-fit max-w-full items-center gap-2 text-sm text-white/70 hover:text-white"
            >
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[#F99F33]" />
              <span className="break-all">{businessEmail}</span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <p className="mt-8 border-t border-white/10 py-5 text-xs text-white/70">
          &copy; <CurrentYear /> Flytics (Figurative Analytics Pvt. Ltd.). All rights reserved.
        </p>
      </div>
    </footer>
  );
}
