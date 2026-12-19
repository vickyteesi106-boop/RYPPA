export const site = {
  name: "RYPPA",
  legalName: "RYPPA",
  tagline: "Agricultural intelligence, made legible.",
  description:
    "RYPPA uses AI to turn photographs of agricultural produce into clear, honest assessments of visible condition — with practical handling, storage and sorting guidance.",
  email: process.env.CONTACT_TO_EMAIL || "team@ryppa.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  paths: {
    platform: "/platform",
    howItWorks: "/how-it-works",
    solutions: "/solutions",
    pricing: "/pricing",
    contact: "/contact",
    privacy: "/privacy",
    terms: "/terms",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const navigation: NavItem[] = [
  { label: "Platform", href: site.paths.platform },
  { label: "Solutions", href: site.paths.solutions },
  { label: "How it works", href: site.paths.howItWorks },
  { label: "Pricing", href: site.paths.pricing },
  { label: "Contact", href: site.paths.contact },
];

export const footerGroups: Array<{ title: string; links: NavItem[] }> = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: site.paths.platform },
      { label: "How it works", href: site.paths.howItWorks },
      { label: "Pricing", href: site.paths.pricing },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Solutions", href: site.paths.solutions },
      { label: "Contact the team", href: site.paths.contact },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: site.paths.privacy },
      { label: "Terms of service", href: site.paths.terms },
    ],
  },
];

export const images = {
  hero: "/images/fresh-produce-display.png",
  assortment: "/images/fresh-veggie-assortment.png",
  qualityLine: "/images/tomato-quality-line.jpg",
  harvest: "/images/sweet-potato-harvest.jpg",
  tomatoes: "/images/heirloom-tomatoes.jpg",
  processing: "/images/produce-processing.jpg",
  crate: "/images/tomatoes-wooden-crate.jpg",
  aubergine: "/images/aubergine-harvest.jpg",
} as const;
