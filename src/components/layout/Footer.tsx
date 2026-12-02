import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#04110D]/90 text-emerald-100/80 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 font-display text-lg font-bold text-white">
                TS
              </span>
              <span className="text-lg font-semibold text-white">
                {SITE_CONFIG.name}
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-emerald-50/85">
              {SITE_CONFIG.tagline} {SITE_CONFIG.supportingMessage}
            </p>

            <p className="text-xs leading-relaxed text-emerald-100/65">
              Operating since {SITE_CONFIG.sinceYear} (formerly{" "}
              {SITE_CONFIG.previousLocations.join(" and ")}).{" "}
              {SITE_CONFIG.operatingModel}
            </p>

            <div className="pt-2">
              <WhatsAppButton variant="outline" label="Chat on WhatsApp" />
            </div>
          </div>

          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E6C68B]">
              Programmes &amp; Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/programmes/sales-marketing-revenue-sprint"
                  className="transition hover:text-white"
                >
                  Sales &amp; Marketing Revenue Sprint
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-productivity"
                  className="transition hover:text-white"
                >
                  AI &amp; Digital Productivity
                </Link>
              </li>
              <li>
                <Link
                  href="/corporate-training"
                  className="transition hover:text-white"
                >
                  Corporate &amp; Institutional Training
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/register" className="transition hover:text-white">
                  Register for Cohort
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3 lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E6C68B]">
              Direct Contact &amp; Legal
            </h3>
            <div className="space-y-2 text-sm text-emerald-50/85">
              <p>
                <strong className="text-white">WhatsApp:</strong>{" "}
                {SITE_CONFIG.contact.whatsappDisplay}
              </p>
              <p>
                <strong className="text-white">Email:</strong>{" "}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="underline decoration-[#E6C68B]/60 underline-offset-4 hover:text-white"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
              <p>
                <strong className="text-white">Bank:</strong>{" "}
                {SITE_CONFIG.bankDetails.bankName} —{" "}
                {SITE_CONFIG.bankDetails.accountNumber} (
                {SITE_CONFIG.bankDetails.accountName})
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2 text-xs text-emerald-100/70">
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms &amp; Conditions
              </Link>
              <Link href="/admin" className="hover:text-white">
                Admin
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-emerald-100/65 sm:flex-row">
          <p>
            &copy; {SITE_CONFIG.sinceYear}–Present {SITE_CONFIG.name}. All
            rights reserved.
          </p>
          <p>{SITE_CONFIG.supportingMessage}</p>
        </div>
      </div>
    </footer>
  );
}