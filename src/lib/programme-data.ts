export interface CurriculumDay {
  dayNumber: number;
  title: string;
  topic: string;
  lessons: string[];
  practicalAssignment: string;
  deliverables: string[];
}

export interface SprintWeek {
  weekNumber: number;
  title: string;
  focus: string[];
  targetActivity: string[];
}

export const METHODOLOGY_STEPS = [
  {
    step: "01",
    name: "LEARN",
    summary: "Understand one focused concept without unnecessary jargon or fluff.",
  },
  {
    step: "02",
    name: "BUILD",
    summary:
      "Create a working sales or marketing asset directly from the lesson.",
  },
  {
    step: "03",
    name: "APPLY",
    summary:
      "Use what you built in your real business, service, or sales role.",
  },
  {
    step: "04",
    name: "PROVE",
    summary:
      "Submit evidence of completed work and receive practical trainer feedback.",
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    number: "1",
    title: "Register and secure your place",
    description:
      "Complete your registration online (₦40,000) and confirm your cohort onboarding on WhatsApp.",
  },
  {
    number: "2",
    title: "Attend five days of live practical training",
    description:
      "Join focused live virtual sessions with demonstrations, clear tasks, and downloadable resources.",
  },
  {
    number: "3",
    title: "Build your sales and marketing tools",
    description:
      "Customize your customer profile, prospect list, outreach scripts, and pipeline tracker.",
  },
  {
    number: "4",
    title: "Complete the 21-day implementation sprint",
    description:
      "Execute daily prospecting, discovery conversations, and structured follow-ups over three guided weeks.",
  },
  {
    number: "5",
    title: "Receive feedback and improve your system",
    description:
      "Submit weekly progress evidence for trainer review, accountability, and practical adjustments.",
  },
] as const;

export const FIVE_DAY_CURRICULUM: CurriculumDay[] = [
  {
    dayNumber: 1,
    title: "DAY 1 — CUSTOMER AND OFFER CLARITY",
    topic: "Stop Selling to Everybody.",
    lessons: [
      "How to identify your ideal customer.",
      "How to understand customer needs and buying motivations.",
      "How to identify urgent customer problems.",
      "How to position an offer around value.",
      "How to communicate why someone should buy.",
    ],
    practicalAssignment:
      "Develop a clear customer profile and improve one product or service offer.",
    deliverables: [
      "Ideal Customer Profile worksheet",
      "Customer Problem Identification worksheet",
      "Offer Positioning Canvas",
    ],
  },
  {
    dayNumber: 2,
    title: "DAY 2 — THE PROSPECTING ENGINE",
    topic: "Build a Pipeline Before You Need Sales.",
    lessons: [
      "Where to find potential customers.",
      "How to identify qualified prospects.",
      "How to build a prospect database.",
      "How to use referrals and direct outreach.",
      "How to write personalised prospecting messages.",
      "How to use digital platforms for customer discovery.",
    ],
    practicalAssignment:
      "Build a list of at least 30 relevant prospects and prepare outreach messages.",
    deliverables: [
      "Prospect Research Template",
      "Lead Qualification Checklist",
      "Outreach Message Templates",
      "Prospect Tracking Spreadsheet",
    ],
  },
  {
    dayNumber: 3,
    title: "DAY 3 — THE CONVERSION CONVERSATION",
    topic: "Turn Interest Into Buying Conversations.",
    lessons: [
      "How to initiate professional conversations.",
      "How to ask discovery questions.",
      "How to uncover customer needs.",
      "How to present solutions.",
      "How to communicate value.",
      "How to handle common objections.",
    ],
    practicalAssignment:
      "Prepare and practise a sales conversation for your own product or service.",
    deliverables: [
      "Discovery Question Bank",
      "Sales Conversation Framework",
      "Presentation Script",
      "Objection Handling Guide",
    ],
  },
  {
    dayNumber: 4,
    title: "DAY 4 — FOLLOW-UP, NEGOTIATION AND CLOSING",
    topic: "Stop Losing Sales After the First Conversation.",
    lessons: [
      "How to follow up professionally.",
      "How to handle price objections.",
      "How to negotiate without unnecessarily reducing prices.",
      "How to communicate value.",
      "How to ask for commitment.",
      "How to manage prospects who are not ready to buy.",
    ],
    practicalAssignment:
      "Create a personalised follow-up sequence and practise handling objections.",
    deliverables: [
      "Follow-up Sequence Templates",
      "Negotiation Preparation Sheet",
      "Objection Response Framework",
      "Sales Closing Checklist",
    ],
  },
  {
    dayNumber: 5,
    title: "DAY 5 — BUILD YOUR REVENUE EXECUTION SYSTEM",
    topic: "From Random Sales Activities to a Consistent Process.",
    lessons: [
      "How to organise a sales pipeline.",
      "How to track prospecting activities.",
      "How to monitor conversions.",
      "How to identify weak points in your sales process.",
      "How to set weekly targets.",
      "How to build a realistic 21-day execution plan.",
    ],
    practicalAssignment:
      "Build a working sales tracker and submit a personal 21-day sales execution plan.",
    deliverables: [
      "Sales Pipeline Dashboard",
      "Daily Sales Activity Tracker",
      "Conversion Metrics Sheet",
      "21-Day Implementation Plan",
    ],
  },
];

export const TWENTY_ONE_DAY_SPRINT: SprintWeek[] = [
  {
    weekNumber: 1,
    title: "WEEK 1: BUILD THE HABIT",
    focus: [
      "Finalise customer profile and offer.",
      "Complete prospect list.",
      "Begin daily prospecting.",
      "Send personalised outreach.",
      "Record responses.",
      "Practise sales conversations.",
    ],
    targetActivity: [
      "Contact relevant prospects consistently.",
      "Record all outreach.",
      "Complete daily tasks.",
      "Submit weekly progress evidence.",
    ],
  },
  {
    weekNumber: 2,
    title: "WEEK 2: IMPROVE CONVERSION",
    focus: [
      "Conduct discovery conversations.",
      "Improve sales presentations.",
      "Practise objection handling.",
      "Follow up with prospects.",
      "Review feedback and adjust messaging where prospects lose interest.",
    ],
    targetActivity: [
      "Log discovery conversations and follow-ups.",
      "Refine messaging based on real prospect responses.",
      "Submit Week 2 evidence for trainer review.",
    ],
  },
  {
    weekNumber: 3,
    title: "WEEK 3: STRENGTHEN THE SYSTEM",
    focus: [
      "Improve pipeline management.",
      "Review conversion performance.",
      "Identify what is working.",
      "Improve follow-up.",
      "Evaluate commercial outcomes.",
      "Prepare a sustainable 30-day sales routine.",
    ],
    targetActivity: [
      "Submit completed prospect database and outreach activity report.",
      "Submit sales conversation reflection, follow-up records, updated pipeline, and 30-day next-step plan.",
    ],
  },
];

export const PRACTICAL_TOOLKIT_ITEMS = [
  "Ideal Customer Profile worksheet",
  "Customer Problem Identification Canvas",
  "Offer Positioning Template",
  "Prospect Research Spreadsheet",
  "Lead Qualification Checklist",
  "Sales Outreach Message Templates",
  "Discovery Questions Library",
  "Sales Presentation Framework",
  "Objection Handling Guide",
  "Follow-up Message Templates",
  "Negotiation Preparation Worksheet",
  "Sales Pipeline Tracker",
  "Daily Sales Activity Tracker",
  "21-Day Execution Planner",
  "AI Sales and Marketing Prompt Library",
] as const;

export const SPRINT_OFFER_INCLUSIONS = [
  "Five days of live instructor-led training",
  "Twenty-one days of guided implementation",
  "Access to more than 10 practical sales and marketing tools",
  "Editable templates, scripts and worksheets",
  "AI-powered prompts and practical resources",
  "Recorded training lessons and session resources",
  "Access to the live cohort",
  "Assignment reviews and trainer feedback",
  "Accountability and progress monitoring",
  "Coaching and participant support throughout the implementation period",
  "A practical 21-day execution tracker",
  "BONUS: Practical AI Productivity Course — Included FREE",
] as const;

export const TARGET_AUDIENCES = [
  {
    title: "Experienced Professionals (40+)",
    highlight:
      "You have spent years building experience. Let's equip you with the tools and methods to make that experience even more valuable today.",
    points: [
      "Practical digital and AI tools explained clearly without technical jargon.",
      "Structured, time-respectful learning designed for busy schedules.",
      "Stay competitive, relevant, and productive in today's economy.",
    ],
  },
  {
    title: "Entrepreneurs & SME Owners",
    highlight:
      "Replace unpredictable word-of-mouth sales with a repeatable customer acquisition system.",
    points: [
      "Attract qualified customers and clarify your commercial offer.",
      "Use practical digital tools to streamline daily sales operations.",
      "Build consistent prospecting and follow-up habits.",
    ],
  },
  {
    title: "Sales & Marketing Professionals",
    highlight:
      "Strengthen your pipeline management, discovery conversations, and deal-closing discipline.",
    points: [
      "Generate more qualified leads and improve conversion rates.",
      "Handle price objections and negotiate without eroding margins.",
      "Increase your measurable commercial value inside your organisation.",
    ],
  },
  {
    title: "Corporates, Agencies & Institutions",
    highlight:
      "Customised training programmes built around measurable workplace performance.",
    points: [
      "Employee sales, marketing, customer service, and AI productivity training.",
      "Delivered remotely across Nigeria by experienced practitioners.",
      "Structured around real tasks, accountability, and practical application.",
    ],
  },
] as const;

export interface ProgrammeOption {
  id: string;
  title: string;
  badge: string;
  confirmedPriceNgn: number | null;
  priceLabel: string;
  summary: string;
}

export const PROGRAMME_CATALOGUE: ProgrammeOption[] = [
  {
    id: "sales-marketing-revenue-sprint",
    title: "The Sales & Marketing Revenue Sprint",
    badge: "Flagship Cohort",
    confirmedPriceNgn: 40000,
    priceLabel: "₦40,000 (Confirmed Pilot Price)",
    summary:
      "5 live training days + 21-day guided sprint, 15 tools, trainer feedback, and FREE AI Productivity Course bonus.",
  },
  {
    id: "ai-digital-productivity",
    title: "Practical AI & Digital Productivity Training",
    badge: "Productivity Track",
    confirmedPriceNgn: null,
    priceLabel: "Included FREE with Revenue Sprint • Standalone / Team Quote via Desk",
    summary:
      "Practical AI for research, writing, customer discovery, outreach prep, and daily workflow organisation.",
  },
  {
    id: "sme-revenue-growth",
    title: "SME Customer Acquisition & Pipeline Systems",
    badge: "Business Track",
    confirmedPriceNgn: null,
    priceLabel: "Confirmed Upon Onboarding / Custom Quote",
    summary:
      "Structured prospecting, offer positioning, follow-up discipline, and conversion tracking for growing businesses.",
  },
  {
    id: "executive-40-plus-upgrade",
    title: "Experience Upgrade for Senior Professionals (40+)",
    badge: "Executive Track",
    confirmedPriceNgn: null,
    priceLabel: "Confirmed Upon Onboarding / Custom Quote",
    summary:
      "Modern digital tools, AI fluency, and commercial positioning tailored for experienced professionals.",
  },
  {
    id: "other-custom-course",
    title: "Other / Customised Training Programme",
    badge: "On-Demand",
    confirmedPriceNgn: null,
    priceLabel: "Custom Quote",
    summary:
      "Specify another course topic, specialised module, or multi-seat registration in the note below.",
  },
];