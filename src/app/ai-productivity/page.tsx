import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: "AI and Digital Productivity",
  description:
    "Use AI practically for research, writing, sales preparation, and daily planning—included free with The Sales & Marketing Revenue Sprint.",
};

const GAINS = [
  {
    title: "Faster Research & Customer Insights",
    detail:
      "Turn raw market notes and client questions into clear briefs in minutes instead of hours.",
  },
  {
    title: "Sharper Writing & Outreach",
    detail:
      "Draft proposals, follow-up messages, and marketing copy while keeping your authentic voice.",
  },
  {
    title: "Better Sales & Meeting Prep",
    detail:
      "Walk into client conversations with tailored discovery questions and objection angles ready.",
  },
  {
    title: "Calm Daily & Weekly Planning",
    detail:
      "Organise priorities and tasks cleanly so high-leverage work gets done first.",
  },
];

export default function AiProductivityPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C68B]">
            AI &amp; Digital Productivity
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Reclaim Hours Every Week With{" "}
            <span className="text-[#E6C68B]">Practical AI.</span>
          </h1>
          <p className="text-base leading-relaxed text-emerald-50/85 sm:text-lg">
            Built for busy professionals (40+), business owners, and teams who
            want practical time savings and clearer output—without technical
            jargon.
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-8 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C68B]">
            Included Bonus Benefit
          </p>
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            BONUS: Practical AI Productivity Course —{" "}
            <span className="text-[#E6C68B]">Included FREE</span>
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
            Every participant who registers and verifies payment for{" "}
            <strong>The Sales &amp; Marketing Revenue Sprint (₦40,000)</strong>{" "}
            receives complimentary access to this course inside their
            participant portal.
          </p>
          <div className="flex flex-col gap-3.5 pt-2 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50"
            >
              <span>Join the Revenue Sprint &amp; Unlock Bonus</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <WhatsAppButton
              variant="outline"
              label="Ask About Team AI Training"
            />
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {GAINS.map((g) => (
            <div key={g.title} className="glass-panel rounded-2xl p-6">
              <div className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#E6C68B]" />
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {g.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-emerald-100/80">
                    {g.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}