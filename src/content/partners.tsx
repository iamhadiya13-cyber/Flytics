import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import {
  ClaudeMark,
  DatabricksMark,
  OracleMark,
} from "@/components/ui/PartnerLogos";

/**
 * Partner strip content. To use the real logos, drop the files into
 * /public/partners/ named exactly: databricks, oracle, claude
 * (extension .svg, .png, .webp or .jpg). When a file exists it is used
 * automatically; otherwise the text wordmark is shown.
 */
const EXTENSIONS = ["svg", "png", "webp", "jpg"] as const;

export interface Partner {
  id: "databricks" | "oracle" | "claude";
  name: string;
  /** public URL of the supplied logo, if the file exists */
  logo: string | null;
  fallback: ReactNode;
}

function findLogo(id: string): string | null {
  for (const ext of EXTENSIONS) {
    const file = path.join(process.cwd(), "public", "partners", `${id}.${ext}`);
    if (fs.existsSync(file)) return `/partners/${id}.${ext}`;
  }
  return null;
}

export function getPartners(): Partner[] {
  return [
    { id: "databricks", name: "Databricks", logo: findLogo("databricks"), fallback: <DatabricksMark /> },
    { id: "oracle", name: "Oracle", logo: findLogo("oracle"), fallback: <OracleMark /> },
    { id: "claude", name: "Claude", logo: findLogo("claude"), fallback: <ClaudeMark /> },
  ];
}
