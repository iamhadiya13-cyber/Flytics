import Link from "next/link";
import Button from "@/components/ui/Button";
import { Sparkles, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center pt-24 pb-20 bg-gradient-to-br from-[#0B1F3A] via-[#1B3F6B] to-[#2F6199] text-white">
      <div className="mx-auto max-w-[600px] px-4 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#F99F33] backdrop-blur-md">
          <Sparkles className="h-8 w-8" />
        </div>

        <p className="mt-8 font-[family-name:var(--font-sora)] text-6xl font-extrabold text-[#F99F33]">
          404
        </p>

        <h1 className="mt-4 font-[family-name:var(--font-sora)] text-3xl font-bold">
          Data Route Not Found
        </h1>

        <p className="mt-4 text-sm text-white/80 leading-relaxed max-w-md mx-auto">
          The pipeline query or page you requested does not exist in our lakehouse. Let us redirect you back to known architectures.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" />
            Return to Home
          </Button>
          <Button href="/solutions" variant="ghost" size="md" className="border-white/30 text-white hover:bg-white/10">
            View Solutions
          </Button>
        </div>
      </div>
    </div>
  );
}
