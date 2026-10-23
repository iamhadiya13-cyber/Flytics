"use client";

import { motion } from "motion/react";
import { ArrowRight, ArrowDown } from "lucide-react";
import Button from "@/components/ui/Button";
import { DURATION, EASE_OUT, REVEAL_Y, STAGGER } from "@/lib/motion";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: STAGGER.hero, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: REVEAL_Y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.hero, ease: EASE_OUT },
  },
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

/** KPI tiles shown in the sample dashboard (illustrative data, not client figures) */
const kpis = [
  { label: "Revenue", value: "$4.8M", delta: "+12.4%", spark: "M0 20 L10 16 L20 18 L30 10 L40 12 L50 4" },
  { label: "Forecast accuracy", value: "94%", delta: "+3.1%", spark: "M0 18 L10 14 L20 15 L30 9 L40 8 L50 5" },
  { label: "Data freshness", value: "Live", delta: "CDC", spark: "M0 12 L10 12 L20 11 L30 12 L40 11 L50 12" },
];

/** area / line chart path points (x 0-420, y 0-150, y grows downward) */
const linePath =
  "M0 112 C 30 104, 50 108, 80 90 S 130 84, 160 66 S 215 58, 250 42";
const areaPath = linePath + " L250 150 L0 150 Z";
const forecastPath = "M250 42 C 280 32, 310 30, 340 20 S 395 12, 420 8";

const channels = [
  { name: "Direct", pct: 72 },
  { name: "Partners", pct: 54 },
  { name: "Online", pct: 38 },
];

const proof = [
  { k: "Databricks", v: "Lakehouse" },
  { k: "Oracle", v: "ERP to cloud" },
  { k: "Unity Catalog", v: "Governed" },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071A33] pt-32 pb-24 text-white lg:pt-40 lg:pb-32">
      {/* Background: slow aurora + fine grid */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-40 -top-40 h-[620px] w-[620px] rounded-full bg-[#2F6199]/60 blur-[120px] motion-safe:animate-aurora" />
        <div className="absolute -bottom-52 right-[-10%] h-[560px] w-[560px] rounded-full bg-[#72A6D9]/25 blur-[130px] motion-safe:animate-aurora [animation-direction:alternate-reverse]" />
        <div className="absolute right-[18%] top-[12%] h-[260px] w-[260px] rounded-full bg-[#F99F33]/20 blur-[110px] motion-safe:animate-aurora" />
        <div
          className="absolute inset-0 opacity-[0.18] [mask-image:radial-gradient(ellipse_at_30%_20%,#000,transparent_72%)]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(114,166,217,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(114,166,217,.35) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-4 md:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: message */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-2 pr-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur-md">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F99F33]/20">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#F99F33]" />
              </span>
              Data architecture and artificial intelligence
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 text-[length:clamp(2.4rem,5.2vw,4.4rem)] font-[family-name:var(--font-sora)] font-extrabold leading-[1.08] tracking-tight text-white"
          >
            Clear data.{" "}
            <span className="relative inline-block sm:whitespace-nowrap">
              <span className="text-gradient-brand">Better decisions.</span>
              <svg
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full"
                aria-hidden="true"
              >
                <motion.path
                  d="M3 9 C 60 2, 140 2, 297 8"
                  fill="none"
                  stroke="#F99F33"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, delay: 1.1, ease: EASE_OUT }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            We help enterprise teams turn disparate operational data into
            reliable systems for strategy, automation, and long-term stability.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="w-full text-base font-bold shadow-xl shadow-[#F99F33]/25 sm:w-auto"
            >
              Schedule a conversation
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href="/solutions"
              variant="ghost"
              size="lg"
              className="w-full border-white/30 text-base text-white hover:border-white/70 hover:bg-white/10 sm:w-auto"
            >
              View services
            </Button>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            {proof.map((p) => (
              <div key={p.k}>
                <dt className="font-[family-name:var(--font-sora)] text-sm font-bold text-white sm:text-base">
                  {p.k}
                </dt>
                <dd className="mt-0.5 text-xs text-white/55 sm:text-sm">{p.v}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Right: analytics dashboard (sample data) */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.7, ease: EASE_OUT }}
          className="relative mx-auto w-full max-w-[520px] lg:col-span-5 lg:mx-0"
        >
          <div className="relative motion-safe:animate-float-slow">
            <div className="absolute -inset-4 -z-10 rounded-[2.2rem] bg-gradient-to-br from-[#72A6D9]/30 via-transparent to-[#F99F33]/25 blur-2xl" />

            <div className="overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#0B1F3A]/70 shadow-2xl shadow-black/40 backdrop-blur-xl">
              {/* title bar with tabs */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div className="flex items-center gap-1 text-[11px] font-semibold">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-white">Overview</span>
                  <span className="px-3 py-1 text-white/45">Revenue</span>
                  <span className="hidden px-3 py-1 text-white/45 sm:inline">Pipeline</span>
                </div>
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/40">
                  Sample data
                </span>
              </div>

              {/* KPI row */}
              <div className="grid grid-cols-3 divide-x divide-white/10 border-b border-white/10">
                {kpis.map((k, i) => (
                  <motion.div
                    key={k.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 1.0 + i * 0.15, ease: EASE_OUT }}
                    className="px-4 py-3.5"
                  >
                    <p className="text-[10px] uppercase tracking-widest text-white/45">{k.label}</p>
                    <div className="mt-1 flex items-end justify-between gap-2">
                      <p className="font-[family-name:var(--font-sora)] text-lg font-bold leading-none text-white sm:text-xl">
                        {k.value}
                      </p>
                      <svg viewBox="0 0 50 24" className="h-5 w-10" aria-hidden="true">
                        <path d={k.spark} fill="none" stroke="#72A6D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <p className="mt-1.5 text-[10px] font-semibold text-emerald-300">{k.delta}</p>
                  </motion.div>
                ))}
              </div>

              {/* main trend chart */}
              <div className="px-4 pb-2 pt-4">
                <div className="mb-1 flex items-center justify-between text-[10px] uppercase tracking-widest text-white/45">
                  <span>Monthly trend</span>
                  <span className="flex items-center gap-3">
                    <span className="flex items-center gap-1.5"><i className="h-1.5 w-3 rounded-full bg-[#72A6D9]" />Actual</span>
                    <span className="flex items-center gap-1.5"><i className="h-1.5 w-3 rounded-full bg-[#F99F33]" />Forecast</span>
                  </span>
                </div>
                <svg viewBox="0 0 420 170" className="w-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#72A6D9" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#72A6D9" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {/* grid */}
                  {[20, 56, 92, 128].map((y) => (
                    <line key={y} x1="0" x2="420" y1={y} y2={y} stroke="rgba(255,255,255,.09)" strokeDasharray="3 5" />
                  ))}
                  {/* area + line */}
                  <motion.path
                    d={areaPath}
                    fill="url(#heroArea)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.6, delay: 1.5, ease: EASE_OUT }}
                  />
                  <motion.path
                    d={linePath}
                    fill="none"
                    stroke="#72A6D9"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, delay: 1.3, ease: EASE_OUT }}
                  />
                  <motion.path
                    d={forecastPath}
                    fill="none"
                    stroke="#F99F33"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray="2 8"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.4, delay: 3.1, ease: EASE_OUT }}
                  />
                  {/* current point */}
                  <motion.g
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 3.2 }}
                  >
                    <circle cx="250" cy="42" r="9" fill="#F99F33" opacity="0.25" className="motion-safe:animate-pulse" />
                    <circle cx="250" cy="42" r="4.5" fill="#fff" stroke="#F99F33" strokeWidth="2.5" />
                  </motion.g>
                  {/* x axis labels */}
                  {months.map((m, i) => (
                    <text key={m} x={i * 80 + 10} y="160" fontSize="10" fill="rgba(255,255,255,.4)">
                      {m}
                    </text>
                  ))}
                </svg>
              </div>

              {/* bottom: donut + channel bars */}
              <div className="grid grid-cols-5 items-center gap-4 border-t border-white/10 px-4 py-4">
                <div className="col-span-2 flex items-center gap-3">
                  <svg viewBox="0 0 42 42" className="h-16 w-16 -rotate-90" aria-hidden="true">
                    <circle cx="21" cy="21" r="15.9" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="5" />
                    <motion.circle
                      cx="21" cy="21" r="15.9" fill="none" stroke="#72A6D9" strokeWidth="5" strokeDasharray="100 100"
                      initial={{ strokeDashoffset: 100 }} animate={{ strokeDashoffset: 38 }}
                      transition={{ duration: 1.6, delay: 1.8, ease: EASE_OUT }}
                    />
                    <motion.circle
                      cx="21" cy="21" r="15.9" fill="none" stroke="#F99F33" strokeWidth="5" strokeDasharray="100 100"
                      initial={{ strokeDashoffset: 100 }} animate={{ strokeDashoffset: 78 }}
                      transition={{ duration: 1.6, delay: 2.1, ease: EASE_OUT }}
                    />
                  </svg>
                  <div>
                    <p className="font-[family-name:var(--font-sora)] text-lg font-bold leading-none text-white">62%</p>
                    <p className="mt-1 text-[10px] uppercase tracking-widest text-white/45">Target met</p>
                  </div>
                </div>
                <ul className="col-span-3 space-y-2.5">
                  {channels.map((c, i) => (
                    <li key={c.name} className="flex items-center gap-3 text-[10px] text-white/55">
                      <span className="w-14 shrink-0 uppercase tracking-widest">{c.name}</span>
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                        <motion.span
                          className="block h-full rounded-full bg-gradient-to-r from-[#2F6199] to-[#72A6D9]"
                          initial={{ width: 0 }}
                          animate={{ width: `${c.pct}%` }}
                          transition={{ duration: 1.3, delay: 2 + i * 0.15, ease: EASE_OUT }}
                        />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* floating chips */}
            <div className="absolute -left-3 top-28 hidden items-center gap-2.5 rounded-2xl border border-white/15 bg-[#0B1F3A]/85 px-4 py-2.5 shadow-xl backdrop-blur-md motion-safe:animate-float sm:flex lg:-left-12">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-white/50">Live sync</p>
                <p className="text-sm font-semibold text-white">Oracle &rarr; Databricks</p>
              </div>
            </div>
            <div className="absolute -bottom-5 right-4 rounded-2xl bg-[#F99F33] px-4 py-2.5 text-[#0B1F3A] shadow-xl shadow-[#F99F33]/30 motion-safe:animate-float [animation-delay:-3s] lg:-right-6">
              <p className="text-[10px] font-semibold uppercase tracking-widest opacity-70">Forecast</p>
              <p className="text-sm font-bold">On track</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/40 lg:flex">
        Scroll
        <ArrowDown className="h-3.5 w-3.5 motion-safe:animate-float" />
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#F7FAFD] to-transparent" />
    </section>
  );
}
