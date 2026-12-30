import { NextResponse } from "next/server";
import { z } from "zod";

import { contactSchema } from "@/lib/contactSchema";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Spam honeypot check
    if (typeof body?.honeypot === "string" && body.honeypot.trim().length > 0) {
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
