"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/motion/FadeUp";
import { 
  Mail, 
  MapPin, 
  Phone, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight 
} from "lucide-react";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  workEmail: z.string().email("Please enter a valid business email"),
  company: z.string().min(2, "Company name is required"),
  techStack: z.string().min(1, "Please select your current tech stack"),
  message: z.string().min(10, "Please provide brief details about your data initiative"),
  consent: z.boolean().refine((val) => val === true, "You must agree to the privacy terms"),
  honeypot: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      workEmail: "",
      company: "",
      techStack: "",
      message: "",
      consent: false,
      honeypot: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (json.success) {
        setIsSubmitted(true);
        reset();
      } else {
        setErrorMessage(json.message || "Something went wrong. Please try again.");
      }
    } catch {
      setErrorMessage("Network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a conversation."
        description="Tell us about your current data setup, existing Oracle or Databricks infrastructure, and where you need support."
        crumbs={[{ label: "Contact" }]}
      >
        <Button href="/careers/apply" variant="ghost" size="md" className="border-white/30 text-white hover:bg-white/10">
          Looking for a job? Apply here
        </Button>
      </PageHero>

      {/* Main Form & Contact Information Grid */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1200px] px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <div>
                {isSubmitted ? (
                  <div className="py-12 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-10 w-10 animate-bounce" />
                    </div>
                    <h3 className="mt-6 font-[family-name:var(--font-sora)] text-2xl font-bold text-[#0B1F3A]">
                      Message received
                    </h3>
                    <p className="mt-3 text-sm text-[#5B6B80] max-w-md mx-auto">
                      Thank you. We will be in touch shortly.
                    </p>
                    <div className="mt-8">
                      <Button
                        variant="secondary"
                        size="md"
                        onClick={() => setIsSubmitted(false)}
                      >
                        Send another message
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Honeypot field (hidden from humans) */}
                    <input
                      type="text"
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register("honeypot")}
                    />

                    {errorMessage && (
                      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-700">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="Your full name"
                          className="w-full rounded-none border-0 border-b border-[#0B1F3A]/25 bg-transparent px-0 py-3 text-base text-[#0B1F3A] transition-[border-color,box-shadow] duration-300 placeholder:text-[#5B6B80]/60 focus:border-[#2F6199] focus:shadow-[0_1px_0_0_#2F6199] focus:outline-none"
                          {...register("fullName")}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
                        )}
                      </div>

                      {/* Work Email */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          placeholder="s.jenkins@enterprise.com"
                          className="w-full rounded-none border-0 border-b border-[#0B1F3A]/25 bg-transparent px-0 py-3 text-base text-[#0B1F3A] transition-[border-color,box-shadow] duration-300 placeholder:text-[#5B6B80]/60 focus:border-[#2F6199] focus:shadow-[0_1px_0_0_#2F6199] focus:outline-none"
                          {...register("workEmail")}
                        />
                        {errors.workEmail && (
                          <p className="mt-1 text-xs text-red-600">{errors.workEmail.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Company */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2">
                          Company Name *
                        </label>
                        <input
                          type="text"
                          placeholder="Acme Global Corporation"
                          className="w-full rounded-none border-0 border-b border-[#0B1F3A]/25 bg-transparent px-0 py-3 text-base text-[#0B1F3A] transition-[border-color,box-shadow] duration-300 placeholder:text-[#5B6B80]/60 focus:border-[#2F6199] focus:shadow-[0_1px_0_0_#2F6199] focus:outline-none"
                          {...register("company")}
                        />
                        {errors.company && (
                          <p className="mt-1 text-xs text-red-600">{errors.company.message}</p>
                        )}
                      </div>

                      {/* Current tech stack */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2">
                          Current Tech Stack *
                        </label>
                        <select
                          className="w-full rounded-none border-0 border-b border-[#0B1F3A]/25 bg-transparent px-0 py-3 text-base text-[#0B1F3A] transition-[border-color,box-shadow] duration-300 placeholder:text-[#5B6B80]/60 focus:border-[#2F6199] focus:shadow-[0_1px_0_0_#2F6199] focus:outline-none"
                          {...register("techStack")}
                        >
                          <option value="">Select</option>
                          <option value="oracle">Oracle ERP / Database</option>
                          <option value="databricks">Databricks</option>
                          <option value="both">Both</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.techStack && (
                          <p className="mt-1 text-xs text-red-600">{errors.techStack.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2">
                        How can we help? *
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Tell us about your current infrastructure and where you need support."
                        className="w-full rounded-none border-0 border-b border-[#0B1F3A]/25 bg-transparent px-0 py-3 text-base text-[#0B1F3A] transition-[border-color,box-shadow] duration-300 placeholder:text-[#5B6B80]/60 focus:border-[#2F6199] focus:shadow-[0_1px_0_0_#2F6199] focus:outline-none"
                        {...register("message")}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
                      )}
                    </div>

                    {/* Consent Checkbox */}
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="consent"
                        className="mt-1 h-4 w-4 rounded border-[#E3ECF5] text-[#F99F33] focus:ring-[#F99F33]"
                        {...register("consent")}
                      />
                      <label htmlFor="consent" className="text-xs text-[#5B6B80] leading-relaxed">
                        I agree to have Flytics store and process my business contact details in accordance with the Privacy Policy for the purpose of responding to my enquiry.
                      </label>
                    </div>
                    {errors.consent && (
                      <p className="text-xs text-red-600">{errors.consent.message}</p>
                    )}

                    {/* Submit Button */}
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full font-bold shadow-lg shadow-[#F99F33]/25"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Start a conversation"}
                      <ArrowRight className="h-4 w-4" />
                    </Button>

                    <p className="text-center text-xs text-[#5B6B80]">
                      No spam. No generic sales pitches. You talk directly with certified engineers.
                    </p>
                  </form>
                )}
              </div>
            </div>

            {/* Info Column: open text, no boxes */}
            <div className="space-y-12 lg:col-span-5 lg:pl-8">
              <div>
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
                  <span className="h-px w-10 bg-[#F99F33]" />
                  What happens next
                </p>
                <ol className="mt-6 space-y-6">
                  {[
                    "A senior architect reviews your submission.",
                    "We schedule a 45-minute working session.",
                    "You receive a practical roadmap and cost view.",
                  ].map((step, i) => (
                    <li key={step} className="flex gap-5 border-t border-[#0B1F3A]/15 pt-5">
                      <span className="font-[family-name:var(--font-sora)] text-2xl font-extrabold text-[#F99F33]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm leading-relaxed text-[#0B1F3A]">{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 flex items-center gap-2 text-xs text-[#5B6B80]">
                  <Clock className="h-3.5 w-3.5 text-[#F99F33]" />
                  48-hour response
                </p>
              </div>

              <div>
                <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#2F6199]">
                  <span className="h-px w-10 bg-[#F99F33]" />
                  Direct contact
                </p>
                <div className="mt-6 space-y-5 text-sm">
                  <a href="mailto:services@flyticsglob.com" className="link-underline flex items-center gap-3 font-semibold text-[#2F6199]">
                    <Mail className="h-4 w-4 text-[#F99F33]" />
                    services@flyticsglob.com
                  </a>
                  <p className="flex items-center gap-3 font-semibold text-[#0B1F3A]">
                    <Phone className="h-4 w-4 text-[#F99F33]" />
                    +91 99981 01011
                  </p>
                </div>
                <p className="mt-5 text-sm text-[#5B6B80]">
                  <span className="font-bold text-[#0B1F3A]">Partnerships:</span>{" "}
                  Databricks Certified Partner | Oracle Partner Network
                </p>

                <div className="mt-8 grid gap-6 border-t border-[#0B1F3A]/15 pt-6 text-sm text-[#5B6B80] sm:grid-cols-2 lg:grid-cols-1">
                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F99F33]" />
                    <address className="not-italic leading-relaxed">
                      <span className="block font-bold text-[#0B1F3A]">India</span>
                      Figurative Analytics Pvt. Ltd.<br />
                      C-1305, Ganesh Glory 11, Jagatpur Road, Ahmedabad 382470
                    </address>
                  </div>
                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F99F33]" />
                    <address className="not-italic leading-relaxed">
                      <span className="block font-bold text-[#0B1F3A]">USA</span>
                      Figurative Analytics LLC<br />
                      16192 Coastal Hwy, Lewes, Delaware 19958
                    </address>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
