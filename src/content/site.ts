/**
 * Central company configuration.
 * ------------------------------------------------------------------
 * Everything a non-developer is likely to change lives here:
 * brand name, contact details, navigation, social links and the
 * optional trust content (testimonials, client logos, stats).
 *
 * IMPORTANT: Values in [square brackets] are placeholders. Replace them
 * with real, verifiable information before going live. Optional trust
 * sections (testimonials, logos, stats) stay hidden while their arrays
 * are empty, so the site never shows invented proof.
 */

export const site = {
  name: "Qualient",
  fullName: "Qualient Lead Generation",
  legalName: "[Qualient Lead Solutions Pvt. Ltd.]",
  tagline: "Quality Leads. Real Conversations. More Business.",
  description:
    "Qualient connects mortgage, real estate, insurance and growing businesses with targeted, verified prospects through lead generation, prospect qualification, appointment setting and digital marketing.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  locale: "en_US",

  contact: {
    email: "hello@example.com",
    salesEmail: "sales@example.com",
    phone: "+1 (000) 000-0000",
    phoneHref: "+10000000000",
    whatsapp: "", // e.g. "https://wa.me/10000000000" — leave empty to hide
    address: "[Street address], [City], [Country]",
    hours: "Mon–Fri, 9:00–18:00 [Time zone]",
    responseTime: "within one business day", // keep this honest
  },

  social: [
    // { label: "LinkedIn", href: "https://www.linkedin.com/company/..." },
  ] as { label: string; href: string }[],

  /** Optional trust content — rendered only when filled in. */
  stats: [
    // { value: "120k+", label: "Leads delivered since 20XX" },
  ] as { value: string; label: string }[],

  testimonials: [
    // { quote: "…", name: "Full Name", role: "Head of Sales", company: "Company" },
  ] as { quote: string; name: string; role: string; company: string }[],

  clientLogos: [
    // { name: "Company", src: "/logos/company.svg" },
  ] as { name: string; src: string }[],
};

export type NavItem = { label: string; href: string; description?: string };

export const primaryNav: NavItem[] = [
  { label: "How it works", href: "/how-it-works" },
  { label: "Lead quality", href: "/lead-quality" },
  { label: "About", href: "/about" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Conditions", href: "/terms" },
];
