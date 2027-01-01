import Card from "@/components/ui/Card";
import type { LucideIcon } from "lucide-react";

export interface AboutCardContent {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function AboutCards({ items, className }: { items: AboutCardContent[]; className: string }) {
  return (
    <ul className={className}>
      {items.map(({ title, description, icon: Icon }) => (
        <li key={title} className="min-w-0 sm:subgrid-rows-3">
          <Card className="h-full sm:subgrid-rows-3">
            <span className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-[#E8F1FA] text-[#2F6199]">
              <Icon aria-hidden="true" className="size-6" />
            </span>
            <h3 className="text-xl font-bold leading-snug text-[#0B1F3A]">{title}</h3>
            <p className="mt-2 text-base leading-relaxed text-[#5B6B80]">{description}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
