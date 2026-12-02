import Link from "next/link";
import { SITE_CONFIG } from "@/lib/config";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4 lg:col-span-2">
            <h2 className="text-xl font-bold text-white">{SITE_CONFIG.name}</h2>
            <p className="text-base font-medium text-emerald-400">
              {SITE_CONFIG.tagline}
            </p>
            <p className="max-w-xl text-base leading-relaxed text-slate-300">
              Operating since {SITE_CONFIG.sinceYear} in Nigeria (previously{" "}
              {SITE_CONFIG.previousLocations.join(" and ")}), now delivering
              practical training remotely with expert trainers across multiple
              Nigerian states.
            </p>
            <p className="text-sm font-medium text-slate-300">
              {SITE_CONFIG.cohortStatus}
            </p>
            <div className="pt-2">
              <WhatsAppButton variant="inline" />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Programmes & Platform
            </h3>
            <ul className="space-y-2.5 text-base">
              <li>
                <Link
                  href="/programmes/sales-marketing-revenue-sprint"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  Sales & Marketing Revenue Sprint
                </Link>
              </li>
              <li>
                <Link
                  href="/ai-productivity"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  AI & Digital Productivity
                </Link>
              </li>
              <li>
                <Link
                  href="/corporate-training"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  Corporate Training
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  Register & Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Company & Support
            </h3>
            <ul className="space-y-2.5 text-base">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <span>WhatsApp: {SITE_CONFIG.contact.whatsappDisplay}</span>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-white underline-offset-4 hover:underline"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          <p>{SITE_CONFIG.supportingMessage}</p>
        </div>
      </div>
    </footer>
  );
}