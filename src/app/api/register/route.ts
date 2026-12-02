import { NextResponse } from "next/server";
import { z } from "zod";
import { SITE_CONFIG } from "@/lib/config";
import { appendRowToSheet } from "@/lib/sheets";

const registrationSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  whatsapp: z.string().min(7, "Please enter a valid WhatsApp phone number"),
  stateOrCountry: z.string().min(2, "Please enter your state or country"),
  occupation: z.string().min(2, "Please enter your occupation or role"),
  organization: z.string().optional().default(""),
  selectedCourses: z
    .array(z.string().min(1))
    .min(1, "Please select at least one course or programme"),
  customCourseNote: z.string().optional().default(""),
  primaryReason: z.string().min(3, "Please select or state your primary reason"),
  currentChallenge: z
    .string()
    .min(5, "Please describe what you are offering or your goal"),
  paymentMethod: z.enum(["bank_transfer", "paystack"]),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registrationSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input fields." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const timestamp = Date.now();
    const registrationId = `REG-${timestamp}`;
    const paymentReference = `TSS-${timestamp}`;
    const createdAt = new Date().toISOString();

    const includesSprint = data.selectedCourses.some((c) =>
      c.toLowerCase().includes("sales & marketing revenue sprint")
    );

    const amountNgn = includesSprint
      ? SITE_CONFIG.flagshipProgramme.priceNgn
      : 0;

    const coursesSummary = data.customCourseNote.trim()
      ? `${data.selectedCourses.join(" | ")} (Note: ${data.customCourseNote.trim()})`
      : data.selectedCourses.join(" | ");

    const initialStatus =
      data.paymentMethod === "bank_transfer"
        ? "Pending Bank Transfer Verification"
        : "Pending Paystack Payment";

    await appendRowToSheet("Registrations", [
      registrationId,
      createdAt,
      data.fullName,
      data.email,
      data.whatsapp,
      data.stateOrCountry,
      data.occupation,
      data.organization,
      data.primaryReason,
      data.currentChallenge,
      coursesSummary,
      amountNgn,
      initialStatus,
      paymentReference,
      data.paymentMethod,
    ]);

    if (data.paymentMethod === "bank_transfer") {
      return NextResponse.json({
        success: true,
        paymentMethod: "bank_transfer",
        registrationId,
        paymentReference,
        amountNgn,
        includesSprint,
        selectedCourses: data.selectedCourses,
        customCourseNote: data.customCourseNote,
        bankDetails: SITE_CONFIG.bankDetails,
      });
    }

    if (!includesSprint || amountNgn <= 0) {
      return NextResponse.json(
        {
          error:
            "Online Paystack checkout is currently set for the ₦40,000 Sales & Marketing Revenue Sprint. Please select Direct Bank Transfer (Access Bank) for other or multi-course selections so we can confirm pricing with you on WhatsApp.",
        },
        { status: 400 }
      );
    }

    const paystackSecret = process.env.PAYSTACK_SECRET_KEY;
    const siteUrl =
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    if (!paystackSecret) {
      return NextResponse.json(
        {
          error:
            "Online Paystack checkout is not configured yet. Please select Bank Transfer (Access Bank) or contact us on WhatsApp.",
        },
        { status: 503 }
      );
    }

    const paystackRes = await fetch(
      "https://api.paystack.co/transaction/initialize",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${paystackSecret}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: data.email,
          amount: amountNgn * 100,
          reference: paymentReference,
          callback_url: `${siteUrl}/register/verify?reference=${paymentReference}`,
          metadata: {
            registrationId,
            fullName: data.fullName,
            whatsapp: data.whatsapp,
            programme: coursesSummary,
          },
        }),
      }
    );

    const paystackData = await paystackRes.json();

    if (!paystackRes.ok || !paystackData.status) {
      return NextResponse.json(
        {
          error:
            paystackData.message ||
            "Could not start Paystack payment. You can use Bank Transfer (Access Bank) instead.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      paymentMethod: "paystack",
      registrationId,
      paymentReference,
      authorizationUrl: paystackData.data.authorization_url,
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      {
        error:
          "Unable to process registration right now. Please reach out on WhatsApp for assistance.",
      },
      { status: 500 }
    );
  }
}