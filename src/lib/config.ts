export const SITE_CONFIG = {
  name: "Top Sale Solution",
  domain: "https://topsalesolution.com.ng",
  tagline: "Your Experience. Upgraded for Today's Economy.",
  supportingMessage:
    "Practical training. Real-world application. Measurable progress.",
  sinceYear: 2018,
  previousLocations: ["Lagos", "Abuja"],
  operatingModel:
    "Fully remote training delivery with a network of expert trainers across multiple states in Nigeria.",
  cohortStatus:
    process.env.NEXT_PUBLIC_COHORT_STATUS ||
    "Next Cohort: Registration Open — Dates Confirmed Upon Enrollment",
  contact: {
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348039622610",
    whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || "08039622610",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "care@topsalesolution.com.ng",
  },
  bankDetails: {
    bankName: "Access Bank",
    accountName: "Top Sale Solution",
    accountNumber: "0105721535",
  },
  flagshipProgramme: {
    slug: "/programmes/sales-marketing-revenue-sprint",
    title: "The Sales & Marketing Revenue Sprint",
    priceNgn: 40000,
    priceFormatted: "₦40,000",
    durationSummary: "5 Days Live Training + 21-Day Implementation Sprint",
    bonusCourse: "BONUS: Practical AI Productivity Course — Included FREE",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Revenue Sprint", href: "/programmes/sales-marketing-revenue-sprint" },
    { label: "AI Productivity", href: "/ai-productivity" },
    { label: "Corporate", href: "/corporate-training" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}