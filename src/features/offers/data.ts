import type { ButtonVariant } from "@/components/ui/Button";
import { careprepUrls, signupLabel } from "@/lib/site";

const foundingPrice = "$99/year";
export const foundingOffer = `${foundingPrice}, locked in for life. Limited to the first 30 students.`;
export const betaPricing = "Early students keep the beta price.";

type PlanId = "free" | "pro" | "schools";

export type Plan = {
  id: PlanId;
  name: string;
  price: string;
  interval?: string;
  sub?: string;
  features: readonly string[];
  note?: string;
  action: string;
  href: string;
  variant: ButtonVariant;
  featured?: boolean;
  /** Section id so links such as `/#schools` land on the card. */
  anchor?: string;
  hint?: string;
};

const free: Plan = {
  id: "free",
  name: "Free",
  price: "$0",
  features: [
    "2 patient simulations",
    "Basic feedback and rationales",
    "View-only EHR access",
    "Earn 2 more free simulations by giving feedback and sharing",
  ],
  note: "Share with friends for 24 hours of Pro access.",
  action: signupLabel,
  href: careprepUrls.signup,
  variant: "secondary",
};

const pro: Plan = {
  id: "pro",
  name: "Pro",
  price: "$19.99",
  interval: "/month",
  features: [
    "Unlimited patient simulations",
    "In-depth clinical rationales",
    "Full EHR integration practice",
    "Early access to new scenarios",
    "Priority support",
  ],
  note: `Founding Member: ${foundingOffer}`,
  action: "Check Pro availability",
  href: careprepUrls.pricing,
  variant: "on-dark",
  featured: true,
  hint: "View current availability on careprep.ai",
};

const schools: Plan = {
  id: "schools",
  name: "Schools",
  price: "Custom",
  sub: "For nursing schools and healthcare organizations",
  features: [
    "Everything in Pro",
    "Customizable patient scenarios",
    "Cohort and learner management",
    "Performance analytics and reporting",
    "LMS integration support",
    "Institutional onboarding and support",
  ],
  note: "Institutional plans available on request.",
  action: "Book a 15-min demo",
  href: careprepUrls.schoolInquiry,
  variant: "primary",
  anchor: "schools",
};

export const plans: readonly Plan[] = [free, pro, schools];

export const planMatrix: readonly { label: string; values: Record<PlanId, string> }[] = [
  { label: "Patient simulations", values: { free: free.features[0], pro: pro.features[0], schools: "Custom" } },
  { label: "Feedback", values: { free: free.features[1], pro: pro.features[1], schools: "Everything in Pro" } },
  { label: "EHR", values: { free: free.features[2], pro: pro.features[2], schools: "Everything in Pro" } },
  {
    label: "For nursing programs",
    values: { free: "Individual use", pro: "Individual use", schools: schools.features.slice(1).join(" · ") },
  },
];

export type FaqItem = { question: string; answer: string; link?: { label: string; href: string } };

export const homeFaq: readonly FaqItem[] = [
  {
    question: "Is CarePrep NCLEX prep?",
    answer:
      "It is clinical-judgment practice built on the same model the NCLEX Next Gen uses. It complements question banks rather than replacing them.",
  },
  {
    question: "How realistic are the patients?",
    answer:
      "Each case is built from a defined clinical picture and reviewed by practicing nurses. Patients respond to what you actually say and do.",
  },
  {
    question: "Do I need clinical experience to start?",
    answer: "No. Stage 1 starts with communication and safety basics, and cases get harder as you progress.",
  },
  { question: "How long does a case take?", answer: "About 15 minutes, in your browser. Nothing to download." },
  {
    question: "Is my practice data private?",
    answer:
      "The sample case on this page plays in your browser and nothing in it is saved; refreshing the page starts it again. On the CarePrep platform, the privacy policy says CarePrep may collect simulation responses, completion status and performance data to provide feedback. You can request deletion of your account and associated data.",
    link: { label: "Read CarePrep’s privacy policy", href: careprepUrls.privacy },
  },
  {
    question: "Can my school use CarePrep?",
    answer:
      "Yes. CarePrep offers institutional plans with custom scenarios, cohort reporting and support for your learning management system. Tell the schools team how many learners you expect and when your course starts.",
    link: { label: "Ask about an institutional plan", href: careprepUrls.schoolInquiry },
  },
];

export const pricingFaq: readonly FaqItem[] = [
  {
    question: "Can I cancel anytime?",
    answer:
      "The free plan has no paid subscription to cancel. CarePrep lists Pro as coming soon and hasn’t published its cancellation or refund terms. If you’re considering Pro, ask support when cancellation would take effect.",
    link: { label: "Contact CarePrep support", href: careprepUrls.helpCenter },
  },
  {
    question: "What counts as a simulation?",
    answer:
      "One simulation follows one fictional patient from handoff through debrief. The free plan lists two simulations. CarePrep hasn’t specified whether replaying a case uses another one. The sample here runs without an account.",
    link: { label: "Try Mr. Alvarez’s case", href: "/#case-replay" },
  },
  {
    question: "Is there a student discount?",
    answer: `CarePrep lists two free simulations and a founding member offer: ${foundingOffer} Its public pricing doesn’t list a separate student discount.`,
    link: { label: "Check current offers", href: careprepUrls.pricing },
  },
  {
    question: "How do schools pay?",
    answer:
      "Schools request a custom quote from CarePrep. The inquiry asks how many people will use the platform and when you plan to start. The schools team can discuss payment options and billing dates for your program.",
    link: { label: "Request a school quote", href: careprepUrls.schoolInquiry },
  },
];
