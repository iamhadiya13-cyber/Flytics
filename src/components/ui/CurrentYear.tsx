"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();

/** Year in the copyright line. Starts at the build year and corrects itself in the browser. */
export default function CurrentYear({ initial = 2026 }: { initial?: number }) {
  const year = useSyncExternalStore(subscribe, getYear, () => initial);
  return <>{year}</>;
}
