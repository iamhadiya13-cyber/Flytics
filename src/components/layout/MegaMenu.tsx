"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart3,
  Database,
  Network,
  Cpu,
  Truck, 
  CloudUpload, 
  Zap, 
  Factory, 
  FlaskConical, 
  ShoppingCart, 
  Server, 
  Flame, 
  ArrowRight,
  Users,
  BookOpen,
  Briefcase,
  Newspaper,
  Building2,
  Mail
} from "lucide-react";

interface MenuItem {
  title: string;
  description: string;
  href: string;
  icon: typeof BarChart3;
}

const menuData: Record<string, MenuItem[]> = {
  Company: [
    {
      title: "Who We Are",
      description: "Our mission, values and the team behind Flytics",
      href: "/about#who-we-are",
      icon: Building2,
    },
    {
      title: "Our Story",
      description: "How Flytics grew from analytics idea to cloud data partner",
      href: "/about#story",
      icon: BookOpen,
    },
    {
      title: "Leadership",
      description: "Meet the people guiding our practice",
      href: "/leadership",
      icon: Users,
    },
    {
      title: "Careers",
      description: "Open roles and how to apply",
      href: "/careers",
      icon: Briefcase,
    },
    {
      title: "Contact",
      description: "Request an assessment or talk to an expert",
      href: "/contact",
      icon: Mail,
    },
  ],
  Services: [
    {
      title: "Data Engineering",
      description: "Stable data pipelines on Databricks Delta Lake and Oracle Cloud",
      href: "/solutions/data-engineering",
      icon: Database,
    },
    {
      title: "Analytics & Business Intelligence",
      description: "Visual clarity for complex systems",
      href: "/solutions/analytics-business-intelligence",
      icon: BarChart3,
    },
    {
      title: "Data Integration",
      description: "Unified operational records across ERP, CRM and databases",
      href: "/solutions/data-integration",
      icon: Network,
    },
    {
      title: "Machine Learning & AI",
      description: "Predictive models for routine operations",
      href: "/solutions/machine-learning-ai",
      icon: Cpu,
    },
  ],
  Platforms: [
    {
      title: "Oracle Ecosystem",
      description: "OCI, Autonomous DB, ODI, OAC, GoldenGate & EPM Cloud",
      href: "/platforms/oracle",
      icon: Server,
    },
    {
      title: "Databricks Lakehouse",
      description: "Delta Lake, Unity Catalog, MLflow & Spark streaming",
      href: "/platforms/databricks",
      icon: Flame,
    },
  ],
  Industries: [
    {
      title: "Manufacturing",
      description: "Smart factory telemetry, OEE tracking & predictive maintenance",
      href: "/industries/manufacturing",
      icon: Factory,
    },
    {
      title: "Pharma & Life Sciences",
      description: "Clinical data harmonization, 21 CFR Part 11 & RWE",
      href: "/industries/pharma",
      icon: FlaskConical,
    },
    {
      title: "Utilities",
      description: "Smart meter pipelines, outage prediction & grid balancing",
      href: "/industries/utilities",
      icon: Zap,
    },
    {
      title: "Retail & CPG",
      description: "Omnichannel analytics, inventory reduction & dynamic pricing",
      href: "/industries/retail-cpg",
      icon: ShoppingCart,
    },
  ],
};

const categoryHref: Record<string, string> = { Company: "/about", Services: "/solutions" };

interface MegaMenuProps {
  /** hovered top-level item, or null when closed */
  category: string | null;
  onClose: () => void;
}

/**
 * One shared dropdown panel under the navbar pill. It spans the pill width,
 * so it can never overflow the screen, and cross-fades between categories.
 */
export default function MegaMenu({ category, onClose }: MegaMenuProps) {
  const items = category ? menuData[category] : undefined;

  return (
    <AnimatePresence>
      {category && items && (
        <motion.div
          key="mega"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 right-0 top-full z-10 pt-3"
        >
          <div className="overflow-hidden rounded-[1.75rem] border border-[#E3ECF5] bg-white/95 px-8 py-7 shadow-[0_30px_60px_-20px_rgba(11,31,58,0.35)] backdrop-blur-xl">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={category}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-x-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
                    <span className="h-px w-6 bg-[#F99F33]" />
                    {category}
                  </p>
                  <Link
                    href={categoryHref[category] ?? "/" + category.toLowerCase()}
                    onClick={onClose}
                    className="link-underline mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0B1F3A] hover:!text-[#0B1F3A]"
                  >
                    {category === "Company" ? "About Flytics" : "Explore all " + category}
                    <ArrowRight className="h-3.5 w-3.5 text-[#F99F33]" />
                  </Link>
                </div>

                <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-9">
                  {items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="group relative isolate flex items-start gap-3 overflow-hidden rounded-xl px-3 py-3.5"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 origin-right scale-x-0 rounded-xl bg-gradient-to-r from-[#E8F1FA] to-[#F4F8FC] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:origin-left group-hover:scale-x-100"
                          />
                          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#F99F33] transition-transform duration-500 group-hover:scale-110" />
                          <span>
                            <span className="block font-[family-name:var(--font-sora)] text-sm font-semibold text-[#0B1F3A] transition-colors group-hover:text-[#2F6199]">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block text-xs leading-relaxed text-[#5B6B80]">
                              {item.description}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
