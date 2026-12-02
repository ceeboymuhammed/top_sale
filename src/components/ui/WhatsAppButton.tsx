"use client";

import { MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/config";

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: "floating" | "inline" | "outline";
  className?: string;
}

export function WhatsAppButton({
  message = "Hello Top Sale Solution, I would like assistance regarding your training programmes and the Sales & Marketing Revenue Sprint (₦40,000).",
  label = `Chat on WhatsApp (${SITE_CONFIG.contact.whatsappDisplay})`,
  variant = "inline",
  className = "",
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp Support ${SITE_CONFIG.contact.whatsappDisplay}`}
        className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-emerald-700 px-5 py-3.5 text-base font-semibold text-white shadow-lg transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-300 ${className}`}
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>WhatsApp Support</span>
      </a>
    );
  }

  if (variant === "outline") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border-2 border-emerald-700 bg-white px-5 py-3 text-base font-semibold text-emerald-800 transition hover:bg-emerald-50 focus:outline-none focus:ring-4 focus:ring-emerald-200 ${className}`}
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-emerald-700 px-5 py-3 text-base font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-300 ${className}`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}