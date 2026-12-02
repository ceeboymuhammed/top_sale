import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone, Globe } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with Top Sale Solution via WhatsApp or email for cohort enrolment, payment confirmation, and institutional training.",
};

export default function ContactPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C68B]">
            Direct Desk
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Start a Direct Conversation With{" "}
            <span className="text-[#E6C68B]">Top Sale Solution.</span>
          </h1>
          <p className="text-base leading-relaxed text-emerald-50/85 sm:text-lg">
            Whether you want to confirm your seat for The Sales &amp;
            Marketing Revenue Sprint or commission training for your
            organisation, reach our team directly.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="glass-panel rounded-2xl p-8 space-y-6">
            <h2 className="font-display text-2xl font-semibold text-white">
              Direct Channels
            </h2>

            <div className="flex items-start gap-3.5 text-sm text-emerald-50/90">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E6C68B]" />
              <div>
                <strong className="block text-white">WhatsApp &amp; Phone</strong>
                {SITE_CONFIG.contact.whatsappDisplay} (+
                {SITE_CONFIG.contact.whatsappNumber})
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-sm text-emerald-50/90">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#E6C68B]" />
              <div>
                <strong className="block text-white">Email</strong>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="underline decoration-[#E6C68B]/60 underline-offset-4 hover:text-white"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-sm text-emerald-50/90">
              <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#E6C68B]" />
              <div>
                <strong className="block text-white">Delivery</strong>
                Operating since {SITE_CONFIG.sinceYear} (formerly Lagos &amp;
                Abuja). {SITE_CONFIG.operatingModel}
              </div>
            </div>

            <div className="pt-2">
              <WhatsAppButton label="Message on WhatsApp" />
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-8 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-white">
              Next Steps for{" "}
              <span className="text-[#E6C68B]">Maximum Value</span>
            </h2>
            <div className="space-y-4 text-sm text-emerald-50/85">
              <div className="rounded-xl border border-white/15 bg-[#04110D]/70 p-5">
                <p className="font-semibold text-white">
                  1. Join The Sales &amp; Marketing Revenue Sprint (₦40,000)
                </p>
                <p className="mt-1 text-xs text-emerald-100/75">
                  5 live days + 21-day sprint + 15 tools + FREE AI
                  Productivity Course.
                </p>
                <Link
                  href="/register"
                  className="mt-3 inline-block text-xs font-semibold text-[#E6C68B] underline underline-offset-4"
                >
                  Proceed to Registration →
                </Link>
              </div>

              <div className="rounded-xl border border-white/15 bg-[#04110D]/70 p-5">
                <p className="font-semibold text-white">
                  2. Commission Team or Institutional Training
                </p>
                <p className="mt-1 text-xs text-emerald-100/75">
                  Customised sales, AI productivity, and leadership sessions.
                </p>
                <Link
                  href="/corporate-training"
                  className="mt-3 inline-block text-xs font-semibold text-[#E6C68B] underline underline-offset-4"
                >
                  Request Corporate Proposal →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}