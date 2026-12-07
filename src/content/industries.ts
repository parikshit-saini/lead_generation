export type Industry = {
  slug: string;
  name: string;
  icon: "Home" | "Building2" | "HeartPulse" | "Wrench" | "Sun" | "Briefcase";
  headline: string;
  intro: string;
  metaDescription: string;
  leadTypes: string[];
  challenges: { title: string; text: string }[];
  criteria: string[];
  services: string[]; // service slugs
};

export const industries: Industry[] = [
  {
    slug: "mortgage",
    name: "Mortgage & Lending",
    icon: "Home",
    headline: "Borrowers who are ready to talk rates, not just browsing them.",
    intro:
      "Purchase, refinance and specialty-loan leads screened for loan purpose, property, timeline and contactability, so your loan officers spend time on applications, not voicemail.",
    metaDescription:
      "Exclusive mortgage leads, refinance leads and live transfers, pre-qualified for loan purpose, property type, credit band and timeline.",
    leadTypes: ["Purchase", "Refinance & cash-out", "FHA / VA / conventional", "Reverse mortgage", "Home equity", "Self-employed & non-QM"],
    challenges: [
      { title: "Shared leads, crowded inboxes", text: "Borrowers who get five calls in ten minutes stop answering. Exclusivity protects your first conversation." },
      { title: "Rate shoppers vs. real borrowers", text: "Timeline, property and purpose questions separate research from intent." },
      { title: "Compliance exposure", text: "Every record carries the consent language and timestamp your compliance team needs." },
    ],
    criteria: ["Loan purpose", "Property type & value range", "Estimated loan amount", "Self-reported credit band", "Timeline to act", "State / licence coverage"],
    services: ["exclusive-inbound-leads", "live-call-transfers", "lead-nurture-reactivation"],
  },
  {
    slug: "insurance",
    name: "Insurance",
    icon: "HeartPulse",
    headline: "Policy seekers matched to the lines and states you write.",
    intro:
      "Life, health, auto, home and commercial insurance leads filtered by coverage type, current carrier, renewal date and licensed state.",
    metaDescription:
      "Insurance leads and live transfers for life, health, Medicare, auto, home and commercial lines, filtered by state, coverage and renewal timing.",
    leadTypes: ["Life & final expense", "Health & Medicare", "Auto", "Home & renters", "Commercial lines", "Renewal-window prospects"],
    challenges: [
      { title: "Licence and state coverage", text: "Leads are filtered to the states and lines you are appointed to write." },
      { title: "Timing is everything", text: "Renewal dates and life events signal when a prospect will actually switch." },
      { title: "Regulated outreach", text: "Consent capture and call-recording rules are built into every campaign." },
    ],
    criteria: ["Coverage type", "Licensed state", "Current carrier", "Renewal / start date", "Household or business size", "Preferred contact time"],
    services: ["live-call-transfers", "exclusive-inbound-leads", "appointment-setting"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    icon: "Building2",
    headline: "Buyers and sellers with a timeline, a budget and a reason to move.",
    intro:
      "Buyer, seller and investor leads qualified on location, price range, financing status and move timeline, then routed to the right agent.",
    metaDescription:
      "Exclusive real estate buyer, seller and investor leads qualified by location, price range, financing status and timeline.",
    leadTypes: ["Buyer leads", "Seller & valuation leads", "Investor leads", "Relocation", "Pre-approved buyers", "Expired & FSBO follow-up"],
    challenges: [
      { title: "Long, uneven timelines", text: "Nurture keeps 6–12 month prospects warm until they are ready." },
      { title: "Agent routing", text: "Leads are routed by area, price band or language to the right agent." },
      { title: "Portal dependency", text: "Your own lead flow means less reliance on shared portal enquiries." },
    ],
    criteria: ["Target area / postcode", "Price range", "Buy, sell or both", "Financing status", "Move timeline", "Property type"],
    services: ["exclusive-inbound-leads", "appointment-setting", "lead-nurture-reactivation"],
  },
  {
    slug: "home-services",
    name: "Home Services",
    icon: "Wrench",
    headline: "Homeowners who need the job done, in the areas you serve.",
    intro:
      "Roofing, HVAC, plumbing, remodelling and restoration leads verified for homeownership, service area and project scope, with booked estimates available.",
    metaDescription:
      "Exclusive home services leads for roofing, HVAC, plumbing, remodelling and restoration, verified for homeownership and service area.",
    leadTypes: ["Roofing", "HVAC", "Plumbing", "Remodelling", "Windows & doors", "Restoration"],
    challenges: [
      { title: "Service-area waste", text: "Postcode-level targeting stops you paying for jobs you cannot reach." },
      { title: "Tyre-kickers", text: "Homeowner status and project scope are confirmed before delivery." },
      { title: "Seasonal swings", text: "Volume caps flex with your crew capacity through the year." },
    ],
    criteria: ["Homeowner confirmed", "Service area / postcode", "Project type & scope", "Urgency", "Budget range", "Preferred estimate time"],
    services: ["exclusive-inbound-leads", "appointment-setting", "live-call-transfers"],
  },
  {
    slug: "solar",
    name: "Solar & Energy",
    icon: "Sun",
    headline: "Homeowners whose roof, bill and timeline make solar a real option.",
    intro:
      "Residential and commercial solar leads screened for ownership, roof suitability, monthly energy spend and utility, with appointments set for your consultants.",
    metaDescription:
      "Solar leads and appointments pre-qualified for homeownership, roof suitability, utility and monthly energy bill.",
    leadTypes: ["Residential solar", "Battery storage", "Commercial solar", "EV chargers", "Energy efficiency", "Financing-ready homeowners"],
    challenges: [
      { title: "Unsuitable properties", text: "Ownership, shading and roof questions filter out jobs that will never install." },
      { title: "Long sales cycles", text: "Booked consultations keep consultants in front of qualified homeowners." },
      { title: "Consumer protection rules", text: "Transparent offers and recorded consent protect your brand." },
    ],
    criteria: ["Homeowner confirmed", "Average monthly bill", "Utility provider", "Roof type & shading", "Credit band (self-reported)", "Timeline"],
    services: ["appointment-setting", "exclusive-inbound-leads", "live-call-transfers"],
  },
  {
    slug: "b2b-technology",
    name: "B2B & Technology",
    icon: "Briefcase",
    headline: "Decision-makers in your ICP, in meetings with your sales team.",
    intro:
      "Account-based prospecting and appointment setting for SaaS, IT services and professional-services firms, measured on meetings and pipeline, not raw contacts.",
    metaDescription:
      "B2B lead generation and appointment setting for SaaS, IT and professional services: ICP research, outbound and qualified meetings.",
    leadTypes: ["SaaS & software", "IT & managed services", "Consulting & agencies", "Financial & CPA firms", "Logistics", "Manufacturing"],
    challenges: [
      { title: "Buying committees", text: "We map the champion, economic buyer and influencers, not just one contact." },
      { title: "Deliverability", text: "Domain care and measured sending keep outreach out of spam." },
      { title: "SDR ramp time", text: "A ready-made outbound engine while you build your own team." },
    ],
    criteria: ["Industry & company size", "Role & seniority", "Tech stack / trigger", "Current solution", "Budget cycle", "Meeting accepted"],
    services: ["b2b-outbound-prospecting", "appointment-setting", "lead-nurture-reactivation"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
