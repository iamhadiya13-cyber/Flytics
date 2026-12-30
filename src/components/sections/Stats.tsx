"use client";

import CountUp from "@/components/motion/CountUp";
import FadeUp from "@/components/motion/FadeUp";

const stats = [
  { value: 40, suffix: "%", label: "Faster reporting", detail: "Average speed-up across cloud migrations" },
  { value: 99.99, suffix: "%", label: "Migration accuracy", detail: "Zero data loss on multi-terabyte cutovers" },
  { value: 20, suffix: "M+", label: "Daily events", detail: "Near real-time streaming analytics" },
  { value: 45, suffix: "%", label: "Lower TCO", detail: "Right-sized, optimised cloud compute" },
];

/** Statistics separated by hairlines. */
export default function Stats() {
  return (
    <section className="border-y border-[#E3ECF5] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 md:px-8">
        <dl className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <FadeUp
              key={stat.label}
              delay={idx * 0.1}
              className="px-2 lg:border-l lg:border-[#0B1F3A]/15 lg:px-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dd className="font-[family-name:var(--font-sora)] text-4xl font-extrabold leading-none sm:text-5xl lg:text-6xl">
                <CountUp end={stat.value} suffix={stat.suffix} className="text-[#2F6199]" />
              </dd>
              <dt className="mt-4 font-[family-name:var(--font-sora)] text-base font-semibold text-[#0B1F3A]">
                {stat.label}
              </dt>
              <p className="mt-1 max-w-[16rem] text-sm text-[#5B6B80]">{stat.detail}</p>
            </FadeUp>
          ))}
        </dl>
      </div>
    </section>
  );
}
