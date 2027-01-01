/**
 * Shared TypeScript types for site content.
 */

/** Icon name from lucide-react */
export type IconName = string;

export type DetailCardIcon =
  | "BedDouble" | "CalendarCheck" | "CalendarMinus" | "DoorClosed" | "Footprints" | "Funnel"
  | "MapPinOff" | "ReceiptText" | "Tags" | "Unlink"
  | "BellRing" | "CalendarX" | "ClipboardList" | "Diff" | "EyeOff" | "FileClock"
  | "FileWarning" | "Hourglass" | "LockKeyhole" | "PackageOpen" | "PackageX"
  | "Scale" | "SearchX" | "Server" | "Warehouse"
  | "Bot" | "BrainCircuit" | "Building2" | "Cable" | "Calculator" | "CalendarCog"
  | "ChartNoAxesColumn" | "ChartNoAxesCombined" | "ClipboardCheck" | "Cloud" | "CloudUpload"
  | "Crosshair" | "DatabaseBackup" | "DatabaseZap" | "DraftingCompass" | "FileCheck2"
  | "FileCode" | "FileSearch" | "Files" | "Gauge" | "GitCompareArrows" | "Landmark" | "Layers"
  | "Lightbulb" | "Link2" | "NotebookTabs" | "PackageSearch" | "PanelsTopLeft" | "Plug"
  | "Presentation" | "Radio" | "Repeat2" | "Rocket" | "Route" | "ServerCog" | "ShieldAlert"
  | "ShieldCheck" | "ShoppingCart" | "SlidersHorizontal" | "Target" | "Timer" | "TrendingUp"
  | "Truck" | "Workflow" | "Wrench" | "Zap";

/** A solution / service offering */
export interface Solution {
  category: "Solution" | "Service";
  id: string;
  slug: string;
  title: string;
  /** short line shown under the title */
  tagline?: string;
  description: string;
  homepageSummary?: string;
  overview: { description?: string; linkLabel: string };
  icon: IconName;
  contactLabel: string;
  contactPrompt: string;
  features: { title: string; description: string; overviewTitle?: string; icon?: DetailCardIcon }[];
  /** measured outcomes; leave empty until real figures exist */
  outcomes: string[];
  /** Performance figure shown on the detail page. */
  metric?: { value: string; label: string };
}

/** Client case study / success story */
export interface CaseStudy {
  id: string;
  slug: string;
  title: string;

  industry: string;
  challenge: string;
  solution: string;
  results: string[];

  image?: string;
}

/** Blog / insight article */
export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  sections: { title: string; description: string }[];

  category: "Data migration" | "Supply chain" | "Data engineering";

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
  profile?: {
    tagline: string;
    headline: string;
    introduction: string;
    challengesHeading?: string;
    challengesIntroduction?: string;
    challenges: {
      icon: DetailCardIcon | "Unplug" | "FileDiff" | "Clock" | "Keyboard";
      challenge: string;
      impact: string;
    }[];
  };
  slug: string;
  title: string;
  description: string;
  challenge: string;
  useCases: {
    title: string;
    description: string;
    icon?: DetailCardIcon;
  }[];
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
