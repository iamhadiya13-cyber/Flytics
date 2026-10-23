import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  workEmail: z.string().email("Please provide a valid work email"),
  company: z.string().min(2, "Company name is required"),
  techStack: z.string().min(1, "Please select your current tech stack"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  consent: z.boolean().refine((val) => val === true, "You must agree to the privacy policy"),
  honeypot: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Spam honeypot check
    if (body.honeypot && body.honeypot.trim().length > 0) {
      // Silently return success to confuse spam bots
      return NextResponse.json({ success: true, message: "Request received" });
    }

    const validated = contactSchema.parse(body);

    // In production, integrate Resend or SMTP here:
    // await resend.emails.send({ ... })
    console.log("Contact message received:", {
      name: validated.fullName,
      email: validated.workEmail,
      company: validated.company,
      techStack: validated.techStack,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Thank you. We will be in touch shortly.",
    });
  } catch (err: unknown) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: err.flatten().fieldErrors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, message: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
