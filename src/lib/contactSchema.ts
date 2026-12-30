import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Full name must be at least 2 characters"),
  workEmail: z.string().trim().email("Please enter a valid business email"),
  company: z.string().trim().min(2, "Please enter your organization or institution name"),
  phone: z.string().trim().refine((value) => {
    if (!value) return true;
    const digits = value.replace(/\D/g, "").length;
    return /^\+?[\d\s().-]+$/.test(value) && digits >= 7 && digits <= 15;
  }, "Enter a valid phone number with your country code").optional(),
  message: z.string().trim().min(10, "Please provide brief details about your inquiry"),
  consent: z.boolean().refine((value) => value, "You must agree to the privacy policy"),
  honeypot: z.string().optional(),
});
