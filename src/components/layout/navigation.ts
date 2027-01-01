import {
  BarChart3, BookOpen, Briefcase, Building2, Cpu, Database, Factory, FileCode,
  CalendarDays, Landmark, Network, Newspaper, ShieldAlert, ShoppingCart, Users, Zap, type LucideIcon,
} from "lucide-react";
import { industries } from "@/content/industries";
import { getOfferingPath, serviceOfferings, solutionOfferings } from "@/content/solutions";
import type { Solution } from "@/types/content";

interface MenuItem {
  title: string;
  href: string;
  description: string;
  icon: LucideIcon;
}

type NavigationItem = { name: string } & (
  | { href: string; overviewLabel?: string; subItems?: MenuItem[] }
  | { href?: never; overviewLabel?: never; subItems: MenuItem[] }
);

const icons: Record<string, LucideIcon> = {
  BarChart3, Building2, CalendarDays, Cpu, Database, Factory, FileCode, Landmark, Network, ShieldAlert, ShoppingCart, Zap,
};

function offeringLink(offering: Solution): MenuItem {
  return {
    title: offering.title,
    href: getOfferingPath(offering),
    description: offering.tagline ?? offering.description,
    icon: icons[offering.icon],
  };
}

export const navigation: NavigationItem[] = [
  {
    name: "Services",
    href: "/services",
    overviewLabel: "Explore services",
    subItems: serviceOfferings.map(offeringLink),
  },
  {
    name: "Solutions",
    href: "/solutions",
    overviewLabel: "Explore solutions",
    subItems: solutionOfferings.map(offeringLink),
  },
  {
    name: "Industries",
    href: "/industries",
    overviewLabel: "Explore industries",
    subItems: industries.map((industry) => ({
      title: industry.title,
      href: `/industries/${industry.slug}`,
      description: industry.description,
      icon: icons[industry.icon],
    })),
  },
  {
    name: "Insights",
    subItems: [
      { title: "Insights", href: "/insights", description: "Articles on data engineering, analytics and AI", icon: Newspaper },
      { title: "Case Studies", href: "/case-studies", description: "Client challenges, solutions and results", icon: BookOpen },
    ],
  },
  { name: "Partnerships", href: "/partnerships" },
  {
    name: "About",
    href: "/about",
    overviewLabel: "About Flytics",
    subItems: [
      { title: "Who We Are", href: "/about#who-we-are", description: "Who we are and how we help businesses", icon: Building2 },
      { title: "Our Story", href: "/about#story", description: "From visual analytics to AI-driven insights", icon: BookOpen },
      { title: "Life@Flytics", href: "/life-at-flytics", description: "How we work, learn and grow together", icon: Users },
      { title: "Careers", href: "/careers", description: "Open roles and how to apply", icon: Briefcase },
    ],
  },
];
