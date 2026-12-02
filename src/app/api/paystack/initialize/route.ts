import { NextResponse } from "next/server";
import { z } from "zod";
import { appendRowToSheet } from "@/lib/sheets";
import { SITE_CONFIG } from "@/lib/config";

const registrationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid email address."),
  whatsapp: z.string().min(7, "Please enter a valid WhatsApp phone number."),
  stateOrCountry: z.string().min(2, "Please enter your state or country."),
  occupation: z.string().min(2, "Please enter your occupation or role."),
  organization: z.string().optional().default(""),
  primaryReason: z.string().min(3, "Please select your primary reason for joining."),
  currentChallenge: z
    .string()
    .min(5, "Please briefly describe your current sales or marketing challenge."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registrationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid registration details." },
        { status: 400 }
      );
    }

    const paystackSecret = process.env.PAYSTACK_SECRET_KEY;
    if (!paystackSecret) {
      return NextResponse.json(
        {
          error:
            "Payment gateway is not yet configured. Please contact support on WhatsApp (08039622610).",
        },
        { status: 500 }
      );
    }

    const registrationId = `TSS-${Date.now()}`;
    const paymentReference = `PAY-${registrationId}`;
    const createdAt = new Date().toISOString();
    const amountNgn = SITE_CONFIG.flagshipProgramme.priceNgn; // 40000
    const amountKobo = amountNgn * 100;

    // 1. Save lead immediately to Google Sheets as Pending Payment
    await appendRowToSheet("Registrations", [
      registrationId,
      createdAt,
      parsed.data.fullName,
      parsed.data.email.toLowerCase().trim(),
      parsed.data.whatsapp.trim(),
      parsed.data.stateOrCountry.trim(),
      parsed.data.occupation.trim(),
      parsed.data.organization.trim(),
      parsed.data.primaryReason.trim(),
      parsed.data.currentChallenge.trim(),
      SITE_CONFIG.flagshipProgramme.title,
      amountNgn,
      "Pending Payment",
      paymentReference,
    ]);

    // 2. Initialize Paystack transaction on the server
    const origin =
      request.headers.get("origin") ||
      process.env.NEXT_PUBLIC_SITE_URL ||
      "http://localhost:3000";

    const callbackUrl = `${origin}/register/verify?reference=${encodeURIComponent(
      paymentReference
    )}`;

    const paystackRes = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${paystackSecret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: parsed.data.email.toLowerCase().trim(),
        amount: amountKobo,
        currency: "NGN",
        reference: paymentReference,
        callback_url: callbackUrl,
        metadata: {
          registrationId,
          fullName: parsed.data.fullName,
          whatsapp: parsed.data.whatsapp,
          programme: SITE_CONFIG.flagshipProgramme.title,
        },
      }),
    });

    const paystackData = await paystackRes.json();

    if (!paystackRes.ok || !paystackData.status || !paystackData.data?.authorization_url) {
      console.error("Paystack initialization failed:", paystackData);
      return NextResponse.json(
        {
          error:
            paystackData.message ||
            "Unable to initialize Paystack checkout. Please try again or reach us on WhatsApp.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      authorizationUrl: paystackData.data.authorization_url,
      reference: paymentReference,
      registrationId,
    });
  } catch (error) {
    console.error("Registration & payment initialization error:", error);
    return NextResponse.json(
      {
        error:
          "Something went wrong while processing your registration. Please contact WhatsApp support (08039622610).",
      },
      { status: 500 }
    );
  }
}