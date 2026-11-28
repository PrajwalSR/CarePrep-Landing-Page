export const conceptAuthor = "Prajwal";

export const signupLabel = "Start free case";

export const careprepUrls = {
  home: "https://careprep.ai/",
  signup: "https://careprep.ai/signup",
  login: "https://careprep.ai/login",
  pricing: "https://careprep.ai/pricing",
  schoolInquiry: "https://careprep.ai/enterprise-contact",
  community: "https://careprep.ai/community",
  careers: "https://careprep.ai/careers",
  helpCenter: "https://careprep.ai/help-center",
  privacy: "https://careprep.ai/privacy-policy",
  terms: "https://careprep.ai/terms",
} as const;

export type SiteLink = { label: string; href: string };

export const navLinks: readonly SiteLink[] = [
  { label: "Product", href: "/#case-replay" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Community", href: careprepUrls.community },
];

export const footerGroups: readonly { title: string; links: readonly SiteLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Product", href: "/#case-replay" },
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Community", href: careprepUrls.community },
      { label: "Careers", href: careprepUrls.careers },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: careprepUrls.privacy },
      { label: "Terms", href: careprepUrls.terms },
    ],
  },
];
