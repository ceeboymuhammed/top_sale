import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Top Sale Solution collects, uses, and protects participant and enquiry information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-slate-200 pb-6">
          <h1 className="text-3xl font-bold text-slate-950 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-base text-slate-600">
            {SITE_CONFIG.name} ({SITE_CONFIG.domain})
          </p>
        </div>

        <section className="space-y-3 text-base leading-relaxed text-slate-700">
          <h2 className="text-xl font-bold text-slate-950">
            1. Information We Collect
          </h2>
          <p>
            When you register for a training programme, submit a corporate
            enquiry, or contact our support team, we collect the details you
            provide—such as your full name, email address, WhatsApp number,
            location, occupation or organisation, stated training goals, and
            payment reference status.
          </p>
        </section>

        <section className="space-y-3 text-base leading-relaxed text-slate-700">
          <h2 className="text-xl font-bold text-slate-950">
            2. How We Use Your Information
          </h2>
          <p>We use your information strictly to:</p>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>Process cohort registrations and verify ₦40,000 payments.</li>
            <li>
              Communicate session schedules, onboarding instructions, learning
              resources, and trainer feedback.
            </li>
            <li>Respond to corporate or institutional training requests.</li>
            <li>Provide participant support via WhatsApp or email.</li>
          </ul>
          <p>
            We do not sell your personal contact details to third-party data
            brokers.
          </p>
        </section>

        <section className="space-y-3 text-base leading-relaxed text-slate-700">
          <h2 className="text-xl font-bold text-slate-950">
            3. Contact &amp; Data Requests
          </h2>
          <p>
            To update your registration details or request removal of your
            enquiry records, contact us at{" "}
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="font-semibold text-slate-950 underline"
            >
              {SITE_CONFIG.contact.email}
            </a>{" "}
            or via WhatsApp on {SITE_CONFIG.contact.whatsappDisplay}.
          </p>
        </section>
      </div>
    </div>
  );
}