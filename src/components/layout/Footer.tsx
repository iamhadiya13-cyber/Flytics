import Link from "next/link";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import LinkedinIcon from "@/components/ui/LinkedinIcon";
import InstagramIcon from "@/components/ui/InstagramIcon";
import { LogoPlate } from "@/components/ui/Logo";
import CurrentYear from "@/components/ui/CurrentYear";

const services = [
  { label: "Data Engineering", href: "/solutions/data-engineering" },
  { label: "Analytics & BI", href: "/solutions/analytics-business-intelligence" },
  { label: "Data Integration", href: "/solutions/data-integration" },
  { label: "Machine Learning & AI", href: "/solutions/machine-learning-ai" },
];

const company = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Case Studies", href: "/work" },
  { label: "Blog & Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

const legal = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Sitemap", href: "/sitemap.xml" },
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

      <div className="mx-auto max-w-[1200px] px-4 pt-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="flex flex-col gap-5 lg:col-span-4">
            <Link href="/" aria-label="Flytics home" className="w-fit">
              <LogoPlate height={40} />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/70">
              Flytics helps you accelerate business growth through visual data
              insights, higher efficiency and a stronger competitive edge,
              using cloud technologies.
            </p>
            <div className="flex items-center gap-3">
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
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F99F33] px-5 py-2.5 text-xs font-bold text-[#0B1F3A] transition-colors duration-300 hover:bg-[#E5871A]"
              >
                Talk to Our Expert
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Services" className="flex flex-col gap-4 lg:col-span-2">
            <h3 className={headingClass}>Services</h3>
            <ul className="flex flex-col gap-3">
              {services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company" className="flex flex-col gap-4 lg:col-span-2">
            <h3 className={headingClass}>Company</h3>
            <ul className="flex flex-col gap-3">
              {company.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Offices */}
          <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-4">
            <h3 className={headingClass}>Global Offices</h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F99F33]" />
                <address className="text-xs not-italic leading-relaxed text-white/70">
                  <span className="block text-sm font-semibold text-white">India</span>
                  Figurative Analytics Pvt. Ltd.
                  <br />
                  C-1305, Ganesh Glory 11, Jagatpur Road, Ahmedabad 382470
                </address>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F99F33]" />
                <address className="text-xs not-italic leading-relaxed text-white/70">
                  <span className="block text-sm font-semibold text-white">USA</span>
                  Figurative Analytics LLC
                  <br />
                  16192 Coastal Hwy, Lewes, Delaware 19958
                </address>
              </div>
            </div>
            <a
              href="mailto:services@flyticsglob.com"
              className="link-underline flex w-fit items-center gap-2 text-sm text-white/70 hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#F99F33]" />
              services@flyticsglob.com
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-xs text-white/55 md:flex-row">
          <p>
            &copy; <CurrentYear /> Flytics (Figurative Analytics Pvt. Ltd. &amp;
            Figurative Analytics LLC). All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-underline inline-block hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
