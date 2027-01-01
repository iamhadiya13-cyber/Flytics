import {
  BedDouble, CalendarCheck, CalendarMinus, DoorClosed, Footprints, Funnel, MapPinOff,
  ReceiptText, Tags, Unlink,
  BellRing, CalendarX, ClipboardList, Diff, EyeOff, FileClock, FileWarning, Hourglass, LockKeyhole,
  PackageOpen, PackageX, Scale, SearchX, Server, Warehouse,
  Bot, BrainCircuit, Building2, Cable, Calculator, CalendarCog, ChartNoAxesColumn,
  ChartNoAxesCombined, ClipboardCheck, Clock, Cloud, CloudUpload, Crosshair, DatabaseBackup,
  DatabaseZap, DraftingCompass, FileCheck2, FileCode, FileDiff, FileSearch, Files, Gauge,
  GitCompareArrows, Keyboard, Landmark, Layers, Lightbulb, Link2, NotebookTabs, PackageSearch,
  PanelsTopLeft, Plug, Presentation, Radio, Repeat2, Rocket, Route, ServerCog, ShieldAlert,
  ShieldCheck, ShoppingCart, SlidersHorizontal, Target, Timer, TrendingUp, Truck, Unplug,
  Workflow, Wrench, Zap,
} from "lucide-react";
import Card from "@/components/ui/Card";

const icons = {
  BedDouble, CalendarCheck, CalendarMinus, DoorClosed, Footprints, Funnel, MapPinOff,
  ReceiptText, Tags, Unlink,
  BellRing, CalendarX, ClipboardList, Diff, EyeOff, FileClock, FileWarning, Hourglass, LockKeyhole,
  PackageOpen, PackageX, Scale, SearchX, Server, Warehouse,
  Bot, BrainCircuit, Building2, Cable, Calculator, CalendarCog, ChartNoAxesColumn,
  ChartNoAxesCombined, ClipboardCheck, Clock, Cloud, CloudUpload, Crosshair, DatabaseBackup,
  DatabaseZap, DraftingCompass, FileCheck2, FileCode, FileDiff, FileSearch, Files, Gauge,
  GitCompareArrows, Keyboard, Landmark, Layers, Lightbulb, Link2, NotebookTabs, PackageSearch,
  PanelsTopLeft, Plug, Presentation, Radio, Repeat2, Rocket, Route, ServerCog, ShieldAlert,
  ShieldCheck, ShoppingCart, SlidersHorizontal, Target, Timer, TrendingUp, Truck, Unplug,
  Workflow, Wrench, Zap,
};

const desktopColumns = {
  3: "min-[75rem]:grid-cols-3",
  4: "min-[75rem]:grid-cols-4",
  5: "min-[75rem]:grid-cols-5",
} as const;

type DetailCard = { title: string; description: string; icon?: keyof typeof icons };

export default function DetailCardGrid({ label, items }: { label: string; items: DetailCard[] }) {
  const columns = items.length >= 5 ? 5 : items.length >= 4 ? 4 : items.length >= 3 ? 3 : null;

  return (
    <ul aria-label={label} className={`mt-10 grid gap-5 sm:grid-cols-2 ${columns ? desktopColumns[columns] : ""}`}>
      {items.map(({ title, description, icon }) => {
        const Icon = icon ? icons[icon] : Layers;
        return (
          <li key={title} className="min-w-0 sm:subgrid-rows-3">
            <Card hover={false} className="h-full sm:subgrid-rows-3 lg:p-7">
              <span className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-[#E8F1FA] text-[#2F6199]">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="text-xl font-bold leading-snug text-[#0B1F3A]">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{description}</p>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
