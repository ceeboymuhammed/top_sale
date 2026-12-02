import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { METHODOLOGY_STEPS } from "@/lib/programme-data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "How Top Sale Solution helps professionals, entrepreneurs, and organisations turn experience into stronger sales, sharper execution, and lasting advantage.",
};

const MEMBER_GAINS = [
  "Turn years of practical experience into a clear, high-value commercial offer.",
  "Find qualified customers consistently instead of relying on chance or referrals.",
  "Use modern digital and AI tools cleanly to save hours every week.",
  "Build disciplined execution habits backed by real trainer feedback.",
];

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C68B]">
            About Top Sale Solution • Since {SITE_CONFIG.sinceYear}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Built to Multiply What{" "}
            <span className="text-[#E6C68B]">You Already Know.</span>
          </h1>
          <p className="text-base leading-relaxed text-emerald-50/85 sm:text-lg">
            Operating in Nigeria since {SITE_CONFIG.sinceYear}—with roots in
            Lagos and Abuja and remote delivery across multiple states—we give
            ambitious professionals, business owners, and organisations the
            practical systems that turn skill into measurable commercial return.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl p-8 space-y-4 lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              What You Gain When You{" "}
              <span className="text-[#E6C68B]">Train With Us</span>
            </h2>
            <p className="text-sm leading-relaxed text-emerald-100/80 sm:text-base">
              Every programme is engineered for maximum personal and commercial
              leverage: practical frameworks you can use immediately, editable
              tools you keep, and structured accountability so your effort
              compounds rather than stalls.
            </p>
            <ul className="space-y-3 pt-2 text-sm text-white/90 sm:text-base">
              {MEMBER_GAINS.map((gain) => (
                <li key={gain} className="flex items-start gap-3">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#E6C68B]" />
                  <span>{gain}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel rounded-2xl p-8 space-y-5 lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-white">
              How We Deliver <span className="text-[#E6C68B]">Nationwide</span>
            </h2>
            <p className="text-sm leading-relaxed text-emerald-100/80">
              {SITE_CONFIG.operatingModel}
            </p>
            <div className="border-t border-white/15 pt-4 space-y-3 text-sm text-emerald-50/85">
              <div>
                <strong className="block text-white">
                  Live Cohort Programmes
                </strong>
                Structured virtual training plus guided implementation sprints for
                individuals and business owners.
              </div>
              <div>
                <strong className="block text-white">
                  On-Demand Institutional Training
                </strong>
                Tailored workshops for corporate teams, NGOs, government
                agencies, and schools.
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            How You Move From Idea to{" "}
            <span className="text-[#E6C68B]">Proven Execution</span>
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {METHODOLOGY_STEPS.map((item) => (
              <div key={item.step} className="glass-panel rounded-2xl p-6">
                <span className="text-xs font-semibold text-[#E6C68B]">
                  {item.step}
                </span>
                <h3 className="mt-1 text-base font-semibold text-white">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-100/75">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel flex flex-col justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Claim Your Advantage in the{" "}
              <span className="text-[#E6C68B]">Next Cohort.</span>
            </h2>
            <p className="mt-1 text-sm text-emerald-100/80">
              {SITE_CONFIG.cohortStatus}
            </p>
          </div>
          <Link
            href="/programmes/sales-marketing-revenue-sprint"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50"
          >
            <span>See What You Get</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}