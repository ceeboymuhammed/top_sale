import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing cohort enrolment, payment, programme delivery, and responsibilities for Top Sale Solution.",
};

export default function TermsPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-bold text-slate-950 sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-base text-slate-600">
            {SITE_CONFIG.name} ({SITE_CONFIG.domain})
          </p>
        </div>

        <section className="space-y-3 text-base leading-relaxed text-slate-700">
          <h2 className="text-xl font-bold text-slate-950">
            1. Programme Scope &amp; Pricing
          </h2>
          <p>
            The pilot cohort fee for{" "}
            <strong>{SITE_CONFIG.flagshipProgramme.title}</strong> is{" "}
            <strong>₦40,000</strong> per participant. Enrolment includes five
            days of live instructor-led training, the 21-day guided
            implementation sprint structure, practical toolkit templates and
            trackers, trainer assignment feedback, and complimentary access to
            the Practical AI Productivity Course bonus.
          </p>
        </section>

        <section className="space-y-3 text-base leading-relaxed text-slate-700">
          <h2 className="text-xl font-bold text-slate-950">
            2. Realistic Expectations &amp; No Guaranteed Revenue Claims
          </h2>
          <p>
            Top Sale Solution provides practical frameworks, tools, coaching,
            and structured accountability. Individual business revenue, client
            conversion numbers, and sales outcomes depend on each
            participant&apos;s market, offer, consistency, and execution. We do
            not guarantee a specific income amount or a fixed number of closed
            deals.
          </p>
        </section>

        <section className="space-y-3 text-base leading-relaxed text-slate-700">
          <h2 className="text-xl font-bold text-slate-950">
            3. Payment &amp; Support
          </h2>
          <p>
            Payments may be made via Direct Bank Transfer to{" "}
            <strong>
              {SITE_CONFIG.bankDetails.bankName} —{" "}
              {SITE_CONFIG.bankDetails.accountName} (
              {SITE_CONFIG.bankDetails.accountNumber})
            </strong>{" "}
            or online via Paystack where enabled. For support, contact{" "}
            {SITE_CONFIG.contact.email} or WhatsApp{" "}
            {SITE_CONFIG.contact.whatsappDisplay}.
          </p>
        </section>
      </div>
    </div>
  );
}