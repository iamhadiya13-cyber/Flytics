"use client";

import { useEffect, useState } from "react";

/** Year in the copyright line. Starts at the build year and corrects itself in the browser. */
export default function CurrentYear({ initial = 2026 }: { initial?: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
