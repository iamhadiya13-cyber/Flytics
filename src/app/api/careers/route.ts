import { NextResponse } from "next/server";
import { z } from "zod";

const careerSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  role: z.string().min(1),
  experience: z.string().min(1),
  profileUrl: z.string().url().optional().or(z.literal("")),
  resumeUrl: z.string().url().optional().or(z.literal("")),
  message: z.string().min(10),
  consent: z.boolean().refine((v) => v === true),
  honeypot: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Spam honeypot: pretend success
    if (body.honeypot && String(body.honeypot).trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    const v = careerSchema.parse(body);

    // In production, send to the hiring inbox / ATS (Resend, SMTP, etc.)
    console.log("Career application received:", {
      name: v.fullName,
      email: v.email,
      role: v.role,
      experience: v.experience,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Application submitted. Our hiring team will be in touch.",
    });
  } catch (err: unknown) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, message: "Please check the form and try again.", errors: err.flatten().fieldErrors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, message: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
