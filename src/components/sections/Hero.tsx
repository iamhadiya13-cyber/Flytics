"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import PageHeroBackground from "@/components/ui/PageHeroBackground";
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

const underline = {
  hidden: { pathLength: 0 },
  visible: {
    pathLength: 1,
    transition: { duration: DURATION.reveal, delay: STAGGER.hero * 2, ease: EASE_OUT },
  },
};

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-10 text-white md:pb-12 lg:grid lg:min-h-[90dvh] lg:content-center lg:pb-9">
      <PageHeroBackground />
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-9 px-4 md:px-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-8 xl:gap-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="min-w-0 text-left"
        >
          <motion.h1
            variants={item}
            className="text-[length:clamp(2rem,3.7vw,2.75rem)] font-[family-name:var(--font-sora)] font-bold leading-[1.12] tracking-tight text-white"
          >
            Simplifying Data.{" "}
            <span className="block w-fit text-[#72A6D9]">
              Empowering Better Decisions.
              <svg
                viewBox="0 0 320 14"
                preserveAspectRatio="none"
                className="mt-1 block h-3 w-full max-[460px]:max-w-[7.5em]"
                aria-hidden="true"
              >
                <motion.path
                  variants={underline}
                  d="M3 10 C34 4 74 4 111 6 S176 10 216 7 S281 3 317 8"
                  fill="none"
                  stroke="#F99F33"
                  strokeWidth={4}
                  strokeLinecap="round"
                  className="motion-reduce:[stroke-dasharray:none]!"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-lg font-semibold leading-snug text-white sm:text-xl"
          >
            Better decisions build stronger businesses.
          </motion.p>

          <motion.p
            variants={item}
            className="mt-3 max-w-[62ch] text-pretty text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Flytics helps enterprises turn scattered operational data into
            reliable, actionable intelligence for smarter strategies,
            streamlined automation and sustainable growth.
          </motion.p>

          <motion.div variants={item} className="mt-7">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="max-w-full px-3 text-center text-base font-bold shadow-xl shadow-[#F99F33]/25 min-[360px]:px-6 min-[390px]:px-8"
            >
              Have a Data Challenge? Let&apos;s talk.
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Button>
          </motion.div>
        </motion.div>
        <Image
          src="/brand/hero-analytics.webp"
          alt="Two business analysts reviewing charts and connected data"
          width={1120}
          height={840}
          sizes="(min-width: 1200px) 451px, (min-width: 1024px) 38vw, (min-width: 544px) 512px, calc(100vw - 32px)"
          loading="eager"
          className="mx-auto block h-auto w-full max-w-lg lg:max-h-[48svh] lg:object-contain"
        />
      </div>
    </section>
  );
}
