import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import {
  FIVE_DAY_CURRICULUM,
  METHODOLOGY_STEPS,
  TARGET_AUDIENCES,
} from "@/lib/programme-data";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export default function HomePage() {
  return (
    <div>
      {/* HERO — LUXURY DARK GREEN & GLASSY WHITE */}
      <section className="border-b border-white/15 py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C68B]">
                Est. 2018 • Remote Across Nigeria
              </p>

              <h1 className="font-display text-4xl font-semibold leading-[1.06] text-white sm:text-6xl lg:text-[4.1rem]">
                Your Experience Is Valuable.{" "}
                <span className="text-[#E6C68B]">
                  Make It More Valuable in Today&apos;s Economy.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
                Practical training and business solutions that help
                professionals, entrepreneurs, and organisations improve
                productivity, strengthen sales, and remain competitive.
              </p>

              <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
                <Link
                  href="/programmes/sales-marketing-revenue-sprint"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50"
                >
                  <span>Explore Our Programmes</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/corporate-training"
                  className="glass-panel inline-flex min-h-[50px] items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.11]"
                >
                  Request Corporate Training
                </Link>
              </div>

              <div className="grid gap-4 border-t border-white/15 pt-6 text-xs text-emerald-100/75 sm:grid-cols-3">
                <div>
                  <strong className="block text-sm text-white">
                    Since 2018
                  </strong>
                  Formerly Lagos &amp; Abuja; remote nationwide.
                </div>
                <div>
                  <strong className="block text-sm text-white">
                    Multi-State Trainers
                  </strong>
                  Practitioners across multiple Nigerian states.
                </div>
                <div>
                  <strong className="block text-sm text-white">
                    Live + 21-Day Sprint
                  </strong>
                  Built around execution, feedback, and proof.
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-panel overflow-hidden rounded-2xl">
                <img
                  src="https://media.istockphoto.com/id/1587604256/photo/portrait-lawyer-and-black-woman-with-tablet-smile-and-happy-in-office-workplace-african.jpg?s=612x612&w=0&k=20&c=n9yulMNKdIYIQC-Qns8agFj6GBDbiKyPRruaUTh4MKs="
                  alt="African executive reviewing strategy on a tablet in a modern office"
                  className="h-80 w-full object-cover object-top sm:h-[26rem]"
                />
                <div className="flex items-center justify-between border-t border-white/15 px-5 py-3.5 text-xs text-emerald-50/85">
                  <span>Virtual General &amp; On-Demand Training</span>
                  <span className="font-semibold text-[#E6C68B]">
                    Learn • Build • Apply • Prove
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLAGSHIP PROGRAMME — GLASSY WHITE PANEL */}
      <section className="border-b border-white/15 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel grid gap-10 rounded-3xl p-8 sm:p-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C68B]">
                Flagship Cohort
              </p>

              <h2 className="font-display text-3xl font-semibold leading-[1.08] text-white sm:text-5xl">
                Your Next Customer{" "}
                <span className="text-[#E6C68B]">
                  Shouldn&apos;t Be Left to Chance.
                </span>
              </h2>

              <p className="text-base leading-relaxed text-emerald-50/85">
                <strong>The Sales &amp; Marketing Revenue Sprint</strong> pairs
                five days of live instruction with a 21-day guided
                implementation sprint, 15 practical tools, trainer feedback, and
                a complimentary <strong>Practical AI Productivity Course</strong>{" "}
                bonus.
              </p>

              <div className="divide-y divide-white/10 border-t border-white/15 pt-2">
                {FIVE_DAY_CURRICULUM.map((day) => (
                  <div
                    key={day.dayNumber}
                    className="flex flex-col justify-between gap-1 py-3 text-sm sm:flex-row sm:items-center"
                  >
                    <span className="font-medium text-white">
                      Day {day.dayNumber}: {day.topic}
                    </span>
                    <span className="text-emerald-100/65">
                      {day.deliverables.length} deliverables
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
                <Link
                  href="/register"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50"
                >
                  <span>Join the Next Cohort</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/programmes/sales-marketing-revenue-sprint"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/20 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.12]"
                >
                  Full Programme Details
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#04110D]/75 p-7 backdrop-blur-md lg:col-span-5">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-100/70">
                  Programme Investment
                </p>
                <p className="text-4xl font-bold text-[#E6C68B]">₦40,000</p>
                <p className="text-xs text-emerald-100/70">
                  {SITE_CONFIG.cohortStatus}
                </p>

                <ul className="space-y-2.5 border-t border-white/15 pt-4 text-sm text-white/90">
                  {[
                    "5 days live instructor-led training",
                    "21-day guided implementation sprint",
                    "15 editable templates, scripts & trackers",
                    "Assignment reviews & trainer feedback",
                    "BONUS: Practical AI Productivity Course (Free)",
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C68B]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/15 pt-4 text-xs text-emerald-100/75 space-y-1">
                <p>
                  <strong className="text-white">Bank Transfer:</strong>{" "}
                  {SITE_CONFIG.bankDetails.bankName} •{" "}
                  {SITE_CONFIG.bankDetails.accountName} •{" "}
                  {SITE_CONFIG.bankDetails.accountNumber}
                </p>
                <p>
                  <strong className="text-white">Online Checkout:</strong>{" "}
                  Paystack enabled
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METHODOLOGY & AUDIENCE — GLASSY CARDS ON DARK GREEN */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-5xl">
              Learn, Build, Apply &amp;{" "}
              <span className="text-[#E6C68B]">Prove in Practice.</span>
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {METHODOLOGY_STEPS.map((m) => (
                <div
                  key={m.step}
                  className="glass-panel rounded-2xl p-5"
                >
                  <span className="text-xs font-semibold text-[#E6C68B]">
                    {m.step}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-white">
                    {m.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-emerald-100/75">
                    {m.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Built for{" "}
              <span className="text-[#E6C68B]">
                Experienced Minds &amp; Growing Teams.
              </span>
            </h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {TARGET_AUDIENCES.map((seg) => (
                <div
                  key={seg.title}
                  className="glass-panel rounded-2xl p-6"
                >
                  <h3 className="text-base font-semibold text-white">
                    {seg.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-50/85">
                    {seg.highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel flex flex-col justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Speak With Our Desk{" "}
                <span className="text-[#E6C68B]">Directly.</span>
              </h2>
              <p className="mt-1 text-sm text-emerald-100/80">
                WhatsApp {SITE_CONFIG.contact.whatsappDisplay} •{" "}
                {SITE_CONFIG.contact.email}
              </p>
            </div>
            <WhatsAppButton label="Message on WhatsApp" />
          </div>
        </div>
      </section>
    </div>
  );
}