"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";
import { jobs } from "@/content/jobs";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  role: z.string().min(1, "Please choose a role"),
  experience: z.string().min(1, "Please select your experience"),
  profileUrl: z.string().url("Enter a full link, e.g. https://linkedin.com/in/you").optional().or(z.literal("")),
  resumeUrl: z.string().url("Enter a full link to your resume").optional().or(z.literal("")),
  message: z.string().min(10, "Tell us a little about yourself (10+ characters)"),
  consent: z.boolean().refine((v) => v === true, "Please agree to the privacy terms"),
  honeypot: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const field =
  "w-full rounded-none border-0 border-b border-[#0B1F3A]/25 bg-transparent px-0 py-3 text-base text-[#0B1F3A] transition-[border-color,box-shadow] duration-300 placeholder:text-[#5B6B80]/60 focus:border-[#2F6199] focus:shadow-[0_1px_0_0_#2F6199] focus:outline-none";
const label = "mb-1 block text-sm font-semibold text-[#0B1F3A]";

export default function CareerApplyForm() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      role: "",
      experience: "",
      profileUrl: "",
      resumeUrl: "",
      message: "",
      consent: false,
      honeypot: "",
    },
  });

  // Pre-select the role when arriving from a "Apply" button (?role=slug)
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("role");
    if (slug && (slug === "open-application" || jobs.some((job) => job.slug === slug))) {
      setValue("role", slug);
    }
  }, [setValue]);

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        setDone(true);
        reset();
      } else {
        setError(json.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="py-12 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h3 className="mt-6 font-[family-name:var(--font-sora)] text-2xl font-bold text-[#0B1F3A]">
          Application received
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm text-[#5B6B80]">
          Thank you for your interest in Flytics. Our hiring team will review your details and get back to you.
        </p>
        <div className="mt-8">
          <Button variant="secondary" size="md" onClick={() => setDone(false)}>
            Submit another application
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-7" noValidate>
      <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("honeypot")} />

      {error && (
        <p className="border-l-2 border-red-500 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="fullName">Full name *</label>
          <input id="fullName" autoComplete="name" type="text" placeholder="e.g. Aditi Sharma" className={field} {...register("fullName")} />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>}
        </div>
        <div>
          <label className={label} htmlFor="email">Email *</label>
          <input id="email" autoComplete="email" type="email" placeholder="you@email.com" className={field} {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <label className={label} htmlFor="phone">Phone (optional)</label>
          <input id="phone" autoComplete="tel" type="tel" placeholder="+91 ..." className={field} {...register("phone")} />
        </div>
        <div>
          <label className={label} htmlFor="experience">Experience *</label>
          <select id="experience" className={field} {...register("experience")}>
            <option value="">Select</option>
            <option value="0-2">0 to 2 years</option>
            <option value="3-5">3 to 5 years</option>
            <option value="6-10">6 to 10 years</option>
            <option value="10+">10+ years</option>
          </select>
          {errors.experience && <p className="mt-1 text-xs text-red-600">{errors.experience.message}</p>}
        </div>
      </div>

      <div>
        <label className={label} htmlFor="role">Role you are applying for *</label>
        <select id="role" className={field} {...register("role")}>
          <option value="">Select a role</option>
          {jobs.map((j) => (
            <option key={j.id} value={j.slug}>
              {j.title} ({j.location})
            </option>
          ))}
          <option value="open-application">Open application</option>
        </select>
        {errors.role && <p className="mt-1 text-xs text-red-600">{errors.role.message}</p>}
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="profileUrl">LinkedIn or portfolio link (optional)</label>
          <input id="profileUrl" type="url" placeholder="https://linkedin.com/in/..." className={field} {...register("profileUrl")} />
          {errors.profileUrl && <p className="mt-1 text-xs text-red-600">{errors.profileUrl.message}</p>}
        </div>
        <div>
          <label className={label} htmlFor="resumeUrl">Resume link (optional)</label>
          <input id="resumeUrl" type="url" placeholder="Drive, OneDrive or Dropbox link" className={field} {...register("resumeUrl")} />
          {errors.resumeUrl && <p className="mt-1 text-xs text-red-600">{errors.resumeUrl.message}</p>}
        </div>
      </div>

      <div>
        <label className={label} htmlFor="message">About you *</label>
        <textarea
          id="message"
          rows={4}
          placeholder="Your background, the work you enjoy and why Flytics."
          className={field}
          {...register("message")}
        />
        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
      </div>

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="consent"
          className="mt-1 h-4 w-4 rounded border-[#E3ECF5] text-[#F99F33] focus:ring-[#F99F33]"
          {...register("consent")}
        />
        <label htmlFor="consent" className="text-xs leading-relaxed text-[#5B6B80]">
          I agree that Flytics may store and process my details to evaluate my application, in line with the Privacy Policy.
        </label>
      </div>
      {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}

      <Button variant="primary" size="lg" className="w-full font-bold" disabled={submitting}>
        {submitting ? "Sending..." : "Submit application"}
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  );
}
