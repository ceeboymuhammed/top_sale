"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/config";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const CORPORATE_FOCUS_AREAS = [
  "Sales & Marketing Execution",
  "AI Productivity for Staff & Managers",
  "Business Development & Client Acquisition",
  "Digital Transformation & Workplace Tools",
  "Customer Service & Client Retention",
  "Customised Institutional Training Programme",
];

export default function CorporateTrainingPage() {
  const [organizationName, setOrganizationName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [focusArea, setFocusArea] = useState(CORPORATE_FOCUS_AREAS[0]);
  const [teamSizeEstimate, setTeamSizeEstimate] = useState("10 - 25 staff");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/corporate-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          organizationName,
          contactPerson,
          email,
          phone,
          focusArea,
          teamSizeEstimate,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Could not submit enquiry.");
      } else {
        setSubmittedId(data.enquiryId);
      }
    } catch {
      setErrorMsg(
        "Network error submitting your request. Please use the WhatsApp button below."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C68B]">
            Corporate, Government, NGO &amp; Institutional Training
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Equip Your Team for{" "}
            <span className="text-[#E6C68B]">
              Stronger Revenue &amp; Output.
            </span>
          </h1>
          <p className="text-base leading-relaxed text-emerald-50/85 sm:text-lg">
            Give your staff practical sales systems, AI productivity habits, and
            customer-facing execution tailored to your organisation&apos;s
            goals—delivered remotely across Nigeria since 2018.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="glass-panel rounded-2xl p-7 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-white">
                What Your Organisation{" "}
                <span className="text-[#E6C68B]">Gets</span>
              </h2>
              <ul className="space-y-2.5 text-sm text-emerald-50/85">
                {CORPORATE_FOCUS_AREAS.map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C68B]" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel rounded-2xl p-7 space-y-3">
              <p className="text-sm text-emerald-100/80">
                <strong>Direct Desk:</strong> {SITE_CONFIG.contact.email} •{" "}
                {SITE_CONFIG.contact.whatsappDisplay}
              </p>
              <WhatsAppButton
                variant="outline"
                label="Speak With Our Team on WhatsApp"
              />
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-8 lg:col-span-7">
            {submittedId ? (
              <div className="space-y-5 py-4">
                <CheckCircle2 className="h-10 w-10 text-[#E6C68B]" />
                <h2 className="font-display text-2xl font-semibold text-white">
                  Proposal Request Logged ({submittedId})
                </h2>
                <p className="text-sm leading-relaxed text-emerald-100/85">
                  Thank you, <strong>{contactPerson}</strong>. We have
                  recorded your request for <strong>{organizationName}</strong>.
                </p>
                <a
                  href={buildWhatsAppUrl(
                    `Hello Top Sale Solution, I submitted a Corporate Training Request (${submittedId}) for ${organizationName} (${focusArea}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#071A14] hover:bg-emerald-50"
                >
                  Confirm on WhatsApp Now
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-display text-2xl font-semibold text-white">
                  Request a Tailored{" "}
                  <span className="text-[#E6C68B]">Training Proposal</span>
                </h2>

                {errorMsg && (
                  <div className="rounded-lg border border-red-400/40 bg-red-950/70 p-3.5 text-sm text-red-200">
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="organizationName"
                    className="block text-sm font-medium text-emerald-50"
                  >
                    Organisation / Institution Name *
                  </label>
                  <input
                    id="organizationName"
                    type="text"
                    required
                    value={organizationName}
                    onChange={(e) => setOrganizationName(e.target.value)}
                    className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-emerald-100/40 focus:border-[#E6C68B] focus:outline-none"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contactPerson"
                      className="block text-sm font-medium text-emerald-50"
                    >
                      Contact Person &amp; Role *
                    </label>
                    <input
                      id="contactPerson"
                      type="text"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-emerald-50"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-emerald-50"
                  >
                    Official Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="focusArea"
                      className="block text-sm font-medium text-emerald-50"
                    >
                      Primary Training Focus *
                    </label>
                    <select
                      id="focusArea"
                      value={focusArea}
                      onChange={(e) => setFocusArea(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-white/20 bg-[#071A14] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                    >
                      {CORPORATE_FOCUS_AREAS.map((area) => (
                        <option key={area} value={area}>
                          {area}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="teamSizeEstimate"
                      className="block text-sm font-medium text-emerald-50"
                    >
                      Estimated Team Size *
                    </label>
                    <select
                      id="teamSizeEstimate"
                      value={teamSizeEstimate}
                      onChange={(e) => setTeamSizeEstimate(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-white/20 bg-[#071A14] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                    >
                      <option value="5 - 10 staff">5 - 10 staff</option>
                      <option value="10 - 25 staff">10 - 25 staff</option>
                      <option value="25 - 50 staff">25 - 50 staff</option>
                      <option value="50+ staff">50+ staff</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-sm font-medium text-emerald-50"
                  >
                    Goals or Preferred Timeline (Optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[50px] w-full rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50 disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Request Training Proposal"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}