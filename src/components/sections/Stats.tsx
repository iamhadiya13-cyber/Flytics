"use client";

import CountUp from "@/components/motion/CountUp";
import FadeUp from "@/components/motion/FadeUp";

const stats = [
  { value: 40, suffix: "%", label: "Faster reporting", detail: "Average speed-up across cloud migrations" },
  { value: 99.99, suffix: "%", label: "Migration accuracy", detail: "Zero data loss on multi-terabyte cutovers" },
  { value: 20, suffix: "M+", label: "Daily events", detail: "Near real-time streaming analytics" },
  { value: 45, suffix: "%", label: "Lower TCO", detail: "Right-sized, optimised cloud compute" },
];

/** Full-bleed dark band, numbers separated by hairlines (no boxes). */
export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-[#0B1F3A] py-20 text-white lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[#F99F33]/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-[1200px] px-4 md:px-8">
        <dl className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <FadeUp
              key={stat.label}
              delay={idx * 0.1}
              className="px-2 lg:border-l lg:border-white/15 lg:px-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dd className="font-[family-name:var(--font-sora)] text-4xl font-extrabold leading-none sm:text-5xl lg:text-6xl">
                <CountUp end={stat.value} suffix={stat.suffix} className="text-[#F99F33]" />
              </dd>
              <dt className="mt-4 font-[family-name:var(--font-sora)] text-base font-semibold text-white">
                {stat.label}
              </dt>
              <p className="mt-1 max-w-[16rem] text-sm text-white/55">{stat.detail}</p>
            </FadeUp>
          ))}
        </dl>
      </div>
    </section>
  );
}
