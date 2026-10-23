/**
 * Shared TypeScript types for site content.
 */

/** Icon name from lucide-react */
export type IconName = string;

/** A solution / service offering */
export interface Solution {
  id: string;
  slug: string;
  title: string;
  /** short line shown under the title */
  tagline?: string;
  description: string;
  icon: IconName;
  features: string[];
  /** measured outcomes; leave empty until real figures exist */
  outcomes: string[];
  /** optional 1-2 line client evidence shown under the service */
  evidence?: string;
}

/** Client case study / success story */
export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  testimonial?: string;
  image?: string;
}

/** Blog / insight article */
export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  category: string;
  readingTime: number;
  image?: string;
}

/** Job opening */
export interface Job {
  id: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: "full-time" | "part-time" | "contract";
  description: string;
  requirements: string[];
  postedAt: string;
}

/** Team / leadership member */
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
  linkedin?: string;
}

/** Industry vertical */
export interface Industry {
  slug: string;
  title: string;
  description: string;
  painPoints: string[];
  useCases: string[];
  icon: IconName;
}

/** Technology platform / partner */
export interface Platform {
  id: string;
  name: string;
  slug: string;
  description: string;
  logo: string;
  partnerLevel?: string;
  capabilities: string[];
}
