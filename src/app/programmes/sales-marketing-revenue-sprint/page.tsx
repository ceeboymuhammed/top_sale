import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import {
  FIVE_DAY_CURRICULUM,
  TWENTY_ONE_DAY_SPRINT,
  PRACTICAL_TOOLKIT_ITEMS,
  SPRINT_OFFER_INCLUSIONS,
} from "@/lib/programme-data";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: "The Sales & Marketing Revenue Sprint",
  description:
    "Build a repeatable customer acquisition and sales conversion system in 5 live days plus a guided 21-day implementation sprint.",
};

const BUYER_BENEFITS = [
  {
    audience: "For Business Owners & Founders",
    gain: "Walk away with a clear ideal buyer profile, 30+ qualified prospects, outreach scripts, and a daily sales tracker your business can run week after week.",
  },
  {
    audience: "For Experienced Professionals (40+)",
    gain: "Package your deep domain expertise into a sharp commercial offer and use practical AI and prospecting tools without wading through tech jargon.",
  },
  {
    audience: "For Sales & Marketing Executives",
    gain: "Sharpen discovery questioning, hold your price with confidence in negotiations, and turn stalled conversations into structured follow-ups.",
  },
];

const FAQS = [
  {
    q: "What tangible assets will I have by the end of the programme?",
    a: "You build your Ideal Customer Profile, Offer Positioning Canvas, 30+ prospect database, outreach and follow-up scripts, discovery & objection guides, sales pipeline tracker, and a 21-day execution plan—plus complimentary access to our Practical AI Productivity Course.",
  },
  {
    q: "Why does the 21-day sprint matter as much as the 5 live days?",
    a: "Five live days give you the blueprint and tools; the 21-day sprint turns them into a working habit with real prospect outreach, trainer feedback, and weekly adjustments.",
  },
  {
    q: "How do I get the free AI Productivity Course?",
    a: "It is included at zero extra cost for every registered participant in The Sales & Marketing Revenue Sprint once payment is verified.",
  },
  {
    q: "Do you guarantee specific revenue or deal numbers?",
    a: "No. We guarantee the live training, all 15+ practical tools, structured 21-day sprint guidance, and trainer feedback. Your commercial results depend on your offer, market, and consistent execution.",
  },
];

export default function RevenueSprintSalesPage() {
  return (
    <div>
      {/* HERO */}
      <section className="border-b border-white/15 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C68B]">
              5 Live Days + 21-Day Guided Sprint • 100% Remote
            </p>

            <h1 className="font-display text-4xl font-semibold leading-[1.06] text-white sm:text-6xl">
              STOP GUESSING WHERE YOUR{" "}
              <span className="text-[#E6C68B]">
                NEXT CUSTOMER WILL COME FROM.
              </span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
              Build a practical customer acquisition and sales conversion system
              in five days, then put it to work through a guided 21-day
              implementation sprint—complete with 15 tools, trainer feedback,
              and a complimentary AI Productivity Course.
            </p>

            <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
              <Link
                href="/register"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50"
              >
                <span>Claim Your Cohort Seat — ₦40,000</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <WhatsAppButton
                variant="outline"
                label={`Ask on WhatsApp (${SITE_CONFIG.contact.whatsappDisplay})`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* MAXIMUM BENEFIT BY AUDIENCE */}
      <section className="border-b border-white/15 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            How You Benefit{" "}
            <span className="text-[#E6C68B]">From This System</span>
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {BUYER_BENEFITS.map((item) => (
              <div key={item.audience} className="glass-panel rounded-2xl p-6">
                <h3 className="text-base font-semibold text-[#E6C68B]">
                  {item.audience}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-emerald-50/85">
                  {item.gain}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5-DAY LIVE CURRICULUM */}
      <section className="border-b border-white/15 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C68B]">
              Stage One • Live Learning &amp; Building
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
              Five Days to Build Your{" "}
              <span className="text-[#E6C68B]">Revenue Engine</span>
            </h2>
          </div>

          <div className="space-y-5">
            {FIVE_DAY_CURRICULUM.map((day) => (
              <article
                key={day.dayNumber}
                className="glass-panel rounded-2xl p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-2 border-b border-white/15 pb-4 sm:flex-row sm:items-center">
                  <h3 className="text-lg font-semibold text-white">
                    {day.title} —{" "}
                    <span className="text-[#E6C68B]">{day.topic}</span>
                  </h3>
                  <span className="text-xs font-medium text-emerald-100/75">
                    Includes Assignment &amp; Tools
                  </span>
                </div>

                <div className="mt-5 grid gap-6 lg:grid-cols-12">
                  <ul className="space-y-2 text-sm text-emerald-50/85 lg:col-span-7">
                    {day.lessons.map((lesson) => (
                      <li key={lesson} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C68B]" />
                        <span>{lesson}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rounded-xl border border-white/15 bg-[#04110D]/70 p-5 lg:col-span-5 space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#E6C68B]">
                      What You Build &amp; Submit
                    </p>
                    <p className="text-sm font-medium text-white">
                      {day.practicalAssignment}
                    </p>
                    <ul className="space-y-1 text-xs text-emerald-100/75">
                      {day.deliverables.map((d) => (
                        <li key={d}>• {d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 21-DAY IMPLEMENTATION SPRINT */}
      <section className="border-b border-white/15 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C68B]">
              Stage Two • Guided Execution
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
              21-Day Sprint to Turn Knowledge Into{" "}
              <span className="text-[#E6C68B]">Daily Momentum</span>
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {TWENTY_ONE_DAY_SPRINT.map((week) => (
              <div key={week.weekNumber} className="glass-panel rounded-2xl p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E6C68B]">
                  {week.title}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-emerald-50/85">
                  {week.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C68B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15 TOOLS + FREE AI COURSE + OFFER */}
      <section className="border-b border-white/15 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl p-7 lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C68B]">
              Practical Toolkit
            </p>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              15 Ready-to-Use <span className="text-[#E6C68B]">Assets</span>
            </h2>
            <ol className="grid gap-2 text-sm text-emerald-50/85 sm:grid-cols-2">
              {PRACTICAL_TOOLKIT_ITEMS.map((tool, i) => (
                <li key={tool} className="flex items-start gap-2">
                  <span className="font-semibold text-[#E6C68B]">
                    {i + 1}.
                  </span>
                  <span>{tool}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="glass-panel rounded-2xl p-7 lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C68B]">
                Complete Enrolment Package
              </p>
              <p className="text-4xl font-bold text-white">₦40,000</p>
              <p className="text-xs text-emerald-100/75">
                {SITE_CONFIG.cohortStatus}
              </p>

              <ul className="space-y-2 border-t border-white/15 pt-4 text-sm text-emerald-50/90">
                {SPRINT_OFFER_INCLUSIONS.map((inc) => (
                  <li key={inc} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C68B]" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 border-t border-white/15 pt-5">
              <Link
                href="/register"
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50"
              >
                <span>Enrol Now — ₦40,000</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <p className="text-center text-xs text-emerald-100/70">
                Access Bank ({SITE_CONFIG.bankDetails.accountNumber}) or
                Paystack
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="font-display text-3xl font-semibold text-white">
            Clear Answers Before You{" "}
            <span className="text-[#E6C68B]">Commit</span>
          </h2>
          {FAQS.map((faq) => (
            <div key={faq.q} className="glass-panel rounded-2xl p-6">
              <h3 className="text-base font-semibold text-white">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}