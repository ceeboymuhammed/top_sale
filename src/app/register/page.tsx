"use client";

import { useState } from "react";
import { CheckCircle2, Landmark, CreditCard, Copy, Check } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/config";
import { PROGRAMME_CATALOGUE } from "@/lib/programme-data";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const PRIMARY_REASONS = [
  "Build a repeatable system to attract more paying customers",
  "Upgrade my sales, prospecting, and closing leverage",
  "Use practical AI & digital tools to multiply weekly output",
  "Scale revenue for my business or consulting practice",
  "Increase my value as a sales or marketing leader",
];

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [stateOrCountry, setStateOrCountry] = useState("");
  const [occupation, setOccupation] = useState("");
  const [organization, setOrganization] = useState("");

  const [selectedCourses, setSelectedCourses] = useState<string[]>([
    PROGRAMME_CATALOGUE[0].title,
  ]);
  const [customCourseNote, setCustomCourseNote] = useState("");

  const [primaryReason, setPrimaryReason] = useState(PRIMARY_REASONS[0]);
  const [currentChallenge, setCurrentChallenge] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<
    "bank_transfer" | "paystack"
  >("bank_transfer");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const [bankTransferConfirmation, setBankTransferConfirmation] = useState<{
    registrationId: string;
    paymentReference: string;
    amountNgn: number;
    includesSprint: boolean;
  } | null>(null);

  function toggleCourse(courseTitle: string) {
    setSelectedCourses((prev) =>
      prev.includes(courseTitle)
        ? prev.filter((item) => item !== courseTitle)
        : [...prev, courseTitle]
    );
  }

  const includesSprint = selectedCourses.some((c) =>
    c.toLowerCase().includes("sales & marketing revenue sprint")
  );
  const hasAdditionalSelections =
    selectedCourses.some(
      (c) => !c.toLowerCase().includes("sales & marketing revenue sprint")
    ) || customCourseNote.trim().length > 0;

  function copyAccountNumber() {
    navigator.clipboard.writeText(SITE_CONFIG.bankDetails.accountNumber);
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2500);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedCourses.length === 0) {
      setErrorMsg("Please select at least one course or programme.");
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          whatsapp,
          stateOrCountry,
          occupation,
          organization,
          selectedCourses,
          customCourseNote,
          primaryReason,
          currentChallenge,
          paymentMethod,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Unable to complete registration.");
        setSubmitting(false);
        return;
      }

      if (data.paymentMethod === "paystack" && data.authorizationUrl) {
        window.location.href = data.authorizationUrl;
        return;
      }

      if (data.paymentMethod === "bank_transfer") {
        setBankTransferConfirmation({
          registrationId: data.registrationId,
          paymentReference: data.paymentReference,
          amountNgn: data.amountNgn,
          includesSprint: data.includesSprint,
        });
        setSubmitting(false);
      }
    } catch {
      setErrorMsg(
        "A network error occurred. Please try again or reach out on WhatsApp."
      );
      setSubmitting(false);
    }
  }

  const summaryCoursesText = customCourseNote.trim()
    ? `${selectedCourses.join(", ")} (Other/Note: ${customCourseNote.trim()})`
    : selectedCourses.join(", ");

  return (
    <div className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C68B]">
            Programme Registration &amp; Enrolment
          </p>
          <h1 className="font-display text-3xl font-semibold text-white sm:text-5xl">
            Select Your Programme(s) &amp;{" "}
            <span className="text-[#E6C68B]">Lock In Your Spot.</span>
          </h1>
          <p className="text-base text-emerald-50/85">
            Register for The Sales &amp; Marketing Revenue Sprint (₦40,000),
            add other training tracks in the same form, or specify another
            course you want to take.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {bankTransferConfirmation ? (
              <div className="glass-panel rounded-3xl p-8 space-y-6">
                <CheckCircle2 className="h-10 w-10 text-[#E6C68B]" />
                <div>
                  <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                    Registration Logged — Next Step on WhatsApp
                  </h2>
                  <p className="mt-2 text-sm text-emerald-100/80">
                    Reference:{" "}
                    <strong className="text-white">
                      {bankTransferConfirmation.paymentReference}
                    </strong>
                  </p>
                  <p className="mt-1 text-xs text-emerald-100/75">
                    Selected: {summaryCoursesText}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-[#04110D]/80 p-6 space-y-2.5 text-sm text-emerald-50">
                  <p>
                    <strong>Bank Name:</strong> {SITE_CONFIG.bankDetails.bankName}
                  </p>
                  <p>
                    <strong>Account Name:</strong>{" "}
                    {SITE_CONFIG.bankDetails.accountName}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-base font-bold text-[#E6C68B]">
                      Account Number: {SITE_CONFIG.bankDetails.accountNumber}
                    </p>
                    <button
                      type="button"
                      onClick={copyAccountNumber}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white hover:bg-white/15"
                    >
                      {copiedAccount ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#E6C68B]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p>
                    <strong>Confirmed Fee for Revenue Sprint:</strong>{" "}
                    {bankTransferConfirmation.includesSprint
                      ? "₦40,000"
                      : "Confirmed with desk on WhatsApp"}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    `Hello Top Sale Solution! I have submitted my registration.\n\nName: ${fullName}\nEmail: ${email}\nSelected Course(s): ${summaryCoursesText}\nReference: ${bankTransferConfirmation.paymentReference}\n\nPlease confirm my enrolment and any additional course details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50"
                >
                  Confirm Registration &amp; Payment on WhatsApp
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5"
              >
                {errorMsg && (
                  <div className="rounded-lg border border-red-400/40 bg-red-950/70 p-3.5 text-sm text-red-200">
                    {errorMsg}
                  </div>
                )}

                {/* MULTI-COURSE SELECTION */}
                <fieldset className="space-y-3">
                  <legend className="text-sm font-semibold text-white">
                    Choose Course(s) to Register For (Select One or More) *
                  </legend>
                  <div className="space-y-2.5">
                    {PROGRAMME_CATALOGUE.map((prog) => {
                      const checked = selectedCourses.includes(prog.title);
                      return (
                        <label
                          key={prog.id}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                            checked
                              ? "border-[#E6C68B] bg-white/[0.1]"
                              : "border-white/15 bg-white/[0.03] hover:bg-white/[0.06]"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCourse(prog.title)}
                            className="mt-1 h-4 w-4 rounded accent-[#E6C68B]"
                          />
                          <div className="flex-1 text-sm">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-semibold text-white">
                                {prog.title}
                              </span>
                              <span className="text-xs font-medium text-[#E6C68B]">
                                {prog.confirmedPriceNgn
                                  ? `₦${prog.confirmedPriceNgn.toLocaleString()}`
                                  : prog.badge}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-emerald-100/75">
                              {prog.summary}
                            </p>
                          </div>
                        </label>
                      );
                    })}
                  </div>

                  <div className="pt-1">
                    <label
                      htmlFor="customCourseNote"
                      className="block text-xs font-medium text-emerald-100/85"
                    >
                      Other Course Title, Multi-Seat Note, or Custom Topic
                      (Optional)
                    </label>
                    <input
                      id="customCourseNote"
                      type="text"
                      value={customCourseNote}
                      onChange={(e) => setCustomCourseNote(e.target.value)}
                      placeholder="e.g. Also interested in registering 2 team members or a specific workshop"
                      className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-2.5 text-sm text-white placeholder:text-emerald-100/40 focus:border-[#E6C68B] focus:outline-none"
                    />
                  </div>
                </fieldset>

                <div className="border-t border-white/15 pt-4 space-y-4">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-emerald-50"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-emerald-50"
                      >
                        Email Address *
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

                    <div>
                      <label
                        htmlFor="whatsapp"
                        className="block text-sm font-medium text-emerald-50"
                      >
                        WhatsApp Phone Number *
                      </label>
                      <input
                        id="whatsapp"
                        type="tel"
                        required
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="stateOrCountry"
                        className="block text-sm font-medium text-emerald-50"
                      >
                        State / Country *
                      </label>
                      <input
                        id="stateOrCountry"
                        type="text"
                        required
                        value={stateOrCountry}
                        onChange={(e) => setStateOrCountry(e.target.value)}
                        className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="occupation"
                        className="block text-sm font-medium text-emerald-50"
                      >
                        Occupation / Role *
                      </label>
                      <input
                        id="occupation"
                        type="text"
                        required
                        value={occupation}
                        onChange={(e) => setOccupation(e.target.value)}
                        className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="organization"
                      className="block text-sm font-medium text-emerald-50"
                    >
                      Business or Organisation Name (Optional)
                    </label>
                    <input
                      id="organization"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="primaryReason"
                      className="block text-sm font-medium text-emerald-50"
                    >
                      Biggest Benefit You Want From Joining *
                    </label>
                    <select
                      id="primaryReason"
                      value={primaryReason}
                      onChange={(e) => setPrimaryReason(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-white/20 bg-[#071A14] px-4 py-3 text-sm text-white focus:border-[#E6C68B] focus:outline-none"
                    >
                      {PRIMARY_REASONS.map((reason) => (
                        <option key={reason} value={reason}>
                          {reason}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="currentChallenge"
                      className="block text-sm font-medium text-emerald-50"
                    >
                      What Are You Selling, Building, or Aiming to Improve? *
                    </label>
                    <textarea
                      id="currentChallenge"
                      rows={3}
                      required
                      value={currentChallenge}
                      onChange={(e) => setCurrentChallenge(e.target.value)}
                      placeholder="Share your offer, role, or target outcome."
                      className="mt-1.5 block w-full rounded-lg border border-white/20 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-emerald-100/40 focus:border-[#E6C68B] focus:outline-none"
                    />
                  </div>
                </div>

                <fieldset className="space-y-3 pt-1">
                  <legend className="text-sm font-semibold text-white">
                    Payment Method *
                  </legend>

                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                      paymentMethod === "bank_transfer"
                        ? "border-[#E6C68B] bg-white/[0.1]"
                        : "border-white/15 bg-white/[0.03]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank_transfer"
                      checked={paymentMethod === "bank_transfer"}
                      onChange={() => setPaymentMethod("bank_transfer")}
                      className="mt-1"
                    />
                    <div className="text-sm">
                      <div className="flex items-center gap-2 font-semibold text-white">
                        <Landmark className="h-4 w-4 text-[#E6C68B]" />
                        <span>Direct Bank Transfer (Access Bank)</span>
                      </div>
                      <p className="mt-1 text-xs text-emerald-100/75">
                        {SITE_CONFIG.bankDetails.bankName} •{" "}
                        {SITE_CONFIG.bankDetails.accountName} •{" "}
                        {SITE_CONFIG.bankDetails.accountNumber}
                      </p>
                    </div>
                  </label>

                  {includesSprint && !hasAdditionalSelections && (
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                        paymentMethod === "paystack"
                          ? "border-[#E6C68B] bg-white/[0.1]"
                          : "border-white/15 bg-white/[0.03]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="paystack"
                        checked={paymentMethod === "paystack"}
                        onChange={() => setPaymentMethod("paystack")}
                        className="mt-1"
                      />
                      <div className="text-sm">
                        <div className="flex items-center gap-2 font-semibold text-white">
                          <CreditCard className="h-4 w-4 text-[#E6C68B]" />
                          <span>Pay ₦40,000 Online via Paystack</span>
                        </div>
                        <p className="mt-1 text-xs text-emerald-100/75">
                          Card, bank transfer, or USSD checkout for The Sales
                          &amp; Marketing Revenue Sprint.
                        </p>
                      </div>
                    </label>
                  )}
                </fieldset>

                <button
                  type="submit"
                  disabled={submitting}
                  className="min-h-[50px] w-full rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#071A14] transition hover:bg-emerald-50 disabled:opacity-60"
                >
                  {submitting
                    ? "Submitting Registration..."
                    : "Submit Course Registration"}
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="glass-panel rounded-2xl p-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E6C68B]">
                Your Selection Summary
              </p>
              <ul className="space-y-2 text-sm text-white">
                {selectedCourses.map((course) => (
                  <li key={course} className="flex items-start gap-2">
                    <span className="text-[#E6C68B]">•</span>
                    <span>{course}</span>
                  </li>
                ))}
                {customCourseNote.trim() && (
                  <li className="text-xs text-emerald-100/80">
                    + Custom note: &ldquo;{customCourseNote.trim()}&rdquo;
                  </li>
                )}
              </ul>

              <div className="border-t border-white/15 pt-4 text-xs text-emerald-100/80 space-y-1.5">
                {includesSprint ? (
                  <p>
                    <strong className="text-white">
                      Sales &amp; Marketing Revenue Sprint:
                    </strong>{" "}
                    ₦40,000 confirmed pilot fee (includes FREE Practical AI
                    Productivity Course bonus).
                  </p>
                ) : (
                  <p>
                    No single-price checkout applied yet—we will confirm pricing
                    for your selected course(s) on WhatsApp.
                  </p>
                )}
                {hasAdditionalSelections && (
                  <p className="text-[#E6C68B]">
                    Additional or custom selections will be confirmed with you
                    directly via WhatsApp after submission.
                  </p>
                )}
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-7 space-y-3">
              <p className="text-xs text-emerald-100/80">
                Want help combining courses or registering a team? Message{" "}
                {SITE_CONFIG.contact.whatsappDisplay}.
              </p>
              <WhatsAppButton
                variant="outline"
                label="Chat on WhatsApp"
                className="w-full"
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}