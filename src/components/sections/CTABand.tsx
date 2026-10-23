import Button from "@/components/ui/Button";
import FadeUp from "@/components/motion/FadeUp";
import { ArrowRight } from "lucide-react";

export default function CTABand() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071A33] py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -right-24 -top-24 h-[480px] w-[480px] rounded-full bg-[#F99F33]/20 blur-[130px] motion-safe:animate-aurora" />
        <div className="absolute -bottom-40 left-[10%] h-[520px] w-[520px] rounded-full bg-[#2F6199]/50 blur-[130px] motion-safe:animate-aurora [animation-direction:alternate-reverse]" />
      </div>

      <div className="mx-auto grid max-w-[1200px] items-end gap-10 px-4 md:px-8 lg:grid-cols-12">
        <FadeUp className="lg:col-span-8">
          <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F99F33]">
            <span className="h-px w-10 bg-[#F99F33]" />
            Start here
          </p>
          <h2 className="font-[family-name:var(--font-sora)] text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let us talk about your data.
          </h2>
          <p className="mt-6 max-w-xl text-base text-white/65 sm:text-lg">
            Tell us about your current infrastructure and where you need support.
          </p>
        </FadeUp>

        <FadeUp delay={0.15} className="flex flex-col gap-4 lg:col-span-4 lg:items-end">
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            className="w-full text-base font-bold shadow-2xl shadow-[#F99F33]/30 sm:w-auto"
          >
            Start a conversation
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            href="/solutions"
            variant="ghost"
            size="lg"
            className="w-full border-white/30 text-white hover:bg-white/10 sm:w-auto"
          >
            View services
          </Button>
          <p className="text-xs text-white/50">Databricks Certified Partner &middot; Oracle Partner Network</p>
        </FadeUp>
      </div>
    </section>
  );
}
