"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/config";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

function VerifyContent() {
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference");

  const [status, setStatus] = useState<"loading" | "verified" | "failed">(
    "loading"
  );
  const [details, setDetails] = useState<{
    fullName?: string;
    email?: string;
    amountNgn?: number;
    error?: string;
  }>({});

  useEffect(() => {
    if (!reference) {
      setStatus("failed");
      setDetails({ error: "No payment reference was found in the URL." });
      return;
    }

    async function verifyPayment() {
      try {
        const res = await fetch(
          `/api/paystack/verify?reference=${encodeURIComponent(reference!)}`
        );
        const data = await res.json();
        if (res.ok && data.verified) {
          setStatus("verified");
          setDetails({
            fullName: data.fullName,
            email: data.email,
            amountNgn: data.amountNgn,
          });
        } else {
          setStatus("failed");
          setDetails({
            error: data.error || "Unable to verify payment.",
          });
        }
      } catch {
        setStatus("failed");
        setDetails({
          error: "Network error while verifying your payment.",
        });
      }
    }

    verifyPayment();
  }, [reference]);

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Loader2 className="h-10 w-10 animate-spin text-emerald-700" />
        <h1 className="mt-4 text-2xl font-bold text-slate-950">
          Verifying Your Payment...
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Please wait while we confirm your transaction with Paystack.
        </p>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 sm:p-10">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-1 h-7 w-7 shrink-0 text-red-700" />
          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-red-950">
              Payment Verification Incomplete
            </h1>
            <p className="text-base text-red-900">{details.error}</p>
            {reference && (
              <p className="text-sm font-mono text-red-900">
                Reference: {reference}
              </p>
            )}
            <div className="pt-2 flex flex-wrap gap-3">
              <WhatsAppButton
                label="Resolve via WhatsApp Support"
                message={`Hello Top Sale Solution, I need assistance verifying my Paystack payment. Reference: ${reference || "N/A"}`}
              />
              <Link
                href="/register"
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-900"
              >
                Return to Registration
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const whatsappConfirmLink = buildWhatsAppUrl(
    `Hello Top Sale Solution! I have completed my ₦40,000 Paystack payment for The Sales & Marketing Revenue Sprint.\n\nName: ${details.fullName}\nEmail: ${details.email}\nReference: ${reference}\n\nPlease confirm my cohort onboarding.`
  );

  return (
    <div className="rounded-2xl border-2 border-emerald-700 bg-white p-8 sm:p-12">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
        <CheckCircle2 className="h-8 w-8" />
      </div>

      <h1 className="mt-5 text-3xl font-bold text-slate-950">
        Registration &amp; Payment Confirmed
      </h1>
      <p className="mt-3 text-lg text-slate-700">
        Welcome, <strong>{details.fullName}</strong>. Your payment of{" "}
        <strong>₦{(details.amountNgn || 40000).toLocaleString()}</strong> for{" "}
        <strong>{SITE_CONFIG.flagshipProgramme.title}</strong> has been
        verified.
      </p>

      <div className="mt-6 rounded-xl bg-slate-50 p-5 text-base text-slate-800 space-y-1.5">
        <p>
          <strong>Payment Reference:</strong> {reference}
        </p>
        <p>
          <strong>Registered Email:</strong> {details.email}
        </p>
        <p>
          <strong>Cohort Status:</strong> {SITE_CONFIG.cohortStatus}
        </p>
      </div>

      <div className="mt-8 space-y-4">
        <p className="text-base font-semibold text-slate-900">
          Next Step: Click below to send your instant WhatsApp confirmation so
          our team can add you to the cohort onboarding list and share your
          portal access details:
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href={whatsappConfirmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-emerald-700 px-7 py-3.5 text-lg font-semibold text-white transition hover:bg-emerald-800"
          >
            Confirm Onboarding on WhatsApp
          </a>
          <Link
            href="/dashboard"
            className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-slate-300 px-6 py-3.5 text-base font-semibold text-slate-900 hover:bg-slate-50"
          >
            Go to Participant Portal
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="py-12 text-center text-base text-slate-600">
              Loading verification details...
            </div>
          }
        >
          <VerifyContent />
        </Suspense>
      </div>
    </div>
  );
}