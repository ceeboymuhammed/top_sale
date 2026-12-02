import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/config";
import {
  appendRowToSheet,
  getSheetRows,
  updateRegistrationPaymentStatus,
} from "@/lib/sheets";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const reference = searchParams.get("reference");

  if (!reference) {
    return NextResponse.json(
      { verified: false, error: "Missing payment reference." },
      { status: 400 }
    );
  }

  const paystackSecret = process.env.PAYSTACK_SECRET_KEY;
  if (!paystackSecret) {
    return NextResponse.json(
      { verified: false, error: "Paystack secret key not configured." },
      { status: 500 }
    );
  }

  try {
    const verifyRes = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: {
          Authorization: `Bearer ${paystackSecret}`,
        },
        cache: "no-store",
      }
    );

    const verifyJson = await verifyRes.json();

    if (
      !verifyRes.ok ||
      !verifyJson.status ||
      verifyJson.data?.status !== "success"
    ) {
      return NextResponse.json(
        {
          verified: false,
          error: "Payment has not been confirmed by Paystack.",
        },
        { status: 400 }
      );
    }

    const paidAmountNgn = Number(verifyJson.data.amount) / 100;
    const expectedAmountNgn = SITE_CONFIG.flagshipProgramme.priceNgn;

    if (paidAmountNgn < expectedAmountNgn) {
      return NextResponse.json(
        {
          verified: false,
          error: `Paid amount (₦${paidAmountNgn.toLocaleString()}) is less than the required ₦${expectedAmountNgn.toLocaleString()}.`,
        },
        { status: 400 }
      );
    }

    const existingPayments = await getSheetRows("Payments");
    const alreadyLogged = existingPayments.some(
      (row, idx) => idx > 0 && row[0]?.trim() === reference
    );

    if (!alreadyLogged) {
      await appendRowToSheet("Payments", [
        reference,
        new Date().toISOString(),
        verifyJson.data.metadata?.registrationId || "",
        verifyJson.data.customer?.email || "",
        paidAmountNgn,
        verifyJson.data.channel || "paystack",
        "success",
      ]);

      await updateRegistrationPaymentStatus(reference, "Paid & Verified");
    }

    return NextResponse.json({
      verified: true,
      reference,
      amountNgn: paidAmountNgn,
      fullName: verifyJson.data.metadata?.fullName || "Participant",
      email: verifyJson.data.customer?.email || "",
    });
  } catch (error) {
    console.error("Paystack verification error:", error);
    return NextResponse.json(
      {
        verified: false,
        error: "Server error verifying payment. Contact WhatsApp support.",
      },
      { status: 500 }
    );
  }
}