import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Bot, FileSpreadsheet, MapPin, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export const metadata: Metadata = {
  title: "AI & Digital Productivity for Senior Professionals",
  description:
    "Translate AI jargon into real-time clarity, learn at your own pace, build a no-code daily agent, and use reusable templates and workbooks—online or in Abuja.",
};

const CORE_BENEFITS = [
  {
    title: "Plain-English Meaning for Every Buzzword",
    detail:
      "Replace confusing tech jargon with clear, practical definitions you understand in real time and apply immediately in meetings and decisions.",
  },
  {
    title: "Your Pace, Real-Time Mastery",
    detail:
      "Progress at a pace that respects your schedule and experience, testing ideas in real time rather than cramming abstract theory.",
  },
  {
    title: "The Right Tool at the Most Needed Moment",
    detail:
      "Know which tool to reach for when preparing a brief, reviewing a proposal, researching a market, or structuring a tough conversation.",
  },
  {
    title: "Build Your Own No-Code Daily Agent",
    detail:
      "Graduate with a practical no-code AI agent tailored to a recurring day-to-day task—no coding background required.",
  },
];

const CURRICULUM_PHASES = [
  {
    phase: "Stage 01 • Clarity",
    title: "Jargon Translated Into Executive Sense",
    points: [
      "What AI, prompts, models, and agents actually mean in daily work",
      "How to spot high-value shortcuts without chasing shiny distractions",
      "Real-time exercises at your own speed",
    ],
  },
  {
    phase: "Stage 02 • Moment Selection",
    title: "Right Tool, Right Moment",
    points: [
      "Matching tools to research, drafting, summarising, and planning",
      "Fast prep before client calls, board reviews, or vendor negotiations",
      "Workbook checkpoints that lock in repeatable habits",
    ],
  },
  {
    phase: "Stage 03 • Build & Keep",
    title: "Your No-Code Agent + Reference Vault",
    points: [
      "Build a working no-code agent for one of your daily routines",
      "Keep structured templates, workbooks, and worksheets for future reference",
      "Carry your system straight into daily operations or the Revenue Sprint",
    ],
  },
];

const REFERENCE_ASSETS = [
  "Reusable prompt & workflow templates for daily tasks",
  "Step-by-step implementation workbooks for self-paced review",
  "Action worksheets for mapping your no-code agent before building",
  "Quick-reference decision sheets for choosing tools under pressure",
];

export default function AiProductivityPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* HERO */}
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C68B]">
            Practical AI &amp; Digital Productivity • Senior Track
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Turn AI Jargon Into{" "}
            <span className="text-[#E6C68B]">Real-Time Advantage</span> at Your
            Own Pace.
          </h1>
          <p className="text-base leading-relaxed text-emerald-50/85 sm:text-lg">
            Designed for senior professionals, directors, and business leaders
            who want clear meaning behind every buzzword, know which tool to use
            when it matters most, and leave with a working{" "}
            <strong>no-code agent</strong> for a daily task—available{" "}
            <strong>online or in person in Abuja</strong>.
          </p>

          <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
            <Link
              href="/register"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50"
            >
              <span>Reserve Your Seat &amp; Claim Bonus</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <WhatsAppButton
              variant="outline"
              label={`Ask About Abuja or Online (${SITE_CONFIG.contact.whatsappDisplay})`}
            />
          </div>
        </div>

        {/* FOUR CORE BENEFITS */}
        <div className="grid gap-6 md:grid-cols-2">
          {CORE_BENEFITS.map((item) => (
            <div key={item.title} className="glass-panel rounded-2xl p-6 sm:p-7">
              <div className="flex items-start gap-3.5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[#E6C68B]" />
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-100/80">
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* NO-CODE AGENT + WORKBOOKS & TEMPLATES */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="glass-panel rounded-2xl p-8 space-y-4 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C68B]">
              <Bot className="h-4 w-4" />
              <span>Capstone Build</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Graduate With a Working{" "}
              <span className="text-[#E6C68B]">No-Code Agent</span>
            </h2>
            <p className="text-sm leading-relaxed text-emerald-50/85 sm:text-base">
              Every trainee builds a practical no-code AI agent for a real
              day-to-day activity—such as preparing meeting briefs, sorting
              client inquiries, drafting recurring updates, or organising
              weekly priorities—so your new AI skill produces a tangible asset
              you keep using.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-8 space-y-4 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C68B]">
              <FileSpreadsheet className="h-4 w-4" />
              <span>Future Reference Vault</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Templates, Workbooks &amp;{" "}
              <span className="text-[#E6C68B]">Worksheets</span>
            </h2>
            <p className="text-sm leading-relaxed text-emerald-100/80">
              Keep structured reference materials long after training ends:
            </p>
            <ul className="space-y-2.5 text-sm text-emerald-50/90">
              {REFERENCE_ASSETS.map((asset) => (
                <li key={asset} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C68B]" />
                  <span>{asset}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* LEARNING PROGRESSION */}
        <div className="space-y-6">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            How You Move From Jargon to{" "}
            <span className="text-[#E6C68B]">A Built No-Code Agent</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {CURRICULUM_PHASES.map((p) => (
              <div key={p.phase} className="glass-panel rounded-2xl p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E6C68B]">
                  {p.phase}
                </p>
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                <ul className="space-y-2 pt-1 text-sm text-emerald-100/80">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="text-[#E6C68B]">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* FLEXIBLE TIME & LOCATION + BONUS OFFER */}
        <div className="glass-panel rounded-3xl p-8 space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex items-start gap-3.5">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-[#E6C68B]" />
              <div>
                <h3 className="text-base font-semibold text-white">
                  Flexible Time — Built Around Your Schedule
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-emerald-100/80">
                  Learn at your own pace in real time without rigid pressure,
                  fitting sessions around executive commitments.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#E6C68B]" />
              <div>
                <h3 className="text-base font-semibold text-white">
                  Flexible Location — Online or In Person in Abuja
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-emerald-100/80">
                  Join remotely from anywhere or arrange offline/in-person
                  training in Abuja for individuals and teams.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/15 pt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C68B]">
                Flagship Cohort Bonus
              </p>
              <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Included FREE With{" "}
                <span className="text-[#E6C68B]">
                  The Sales &amp; Marketing Revenue Sprint (₦40,000)
                </span>
              </h2>
              <p className="text-sm text-emerald-100/80">
                Register for the Revenue Sprint to unlock this AI &amp; Digital
                Productivity track at zero extra cost, or select it on the
                registration form.
              </p>
            </div>

            <Link
              href="/register"
              className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-7 py-3 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50"
            >
              <span>Register Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}